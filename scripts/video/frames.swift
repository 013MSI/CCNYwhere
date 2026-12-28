/// Sample an oriented walkthrough at a fixed interval into a new frame directory.
/// Name each JPEG by elapsed hundredths of a second for matching across passes.
import AppKit
import AVFoundation

let args = CommandLine.arguments
guard args.count == 5, let step = Int(args[3]), step > 0,
      let size = Int(args[4]), size > 0 else {
    fatalError("Usage: swift frames.swift VIDEO DIRECTORY STEP_CENTISECONDS MAX_DIMENSION")
}
let asset = AVURLAsset(url: URL(fileURLWithPath: args[1]))
let duration = asset.duration.seconds
guard duration.isFinite && duration > 0 else { fatalError("Cannot read video duration") }
let directory = URL(fileURLWithPath: args[2], isDirectory: true)
guard !FileManager.default.fileExists(atPath: directory.path) else {
    fatalError("Choose a new output directory to avoid mixing recordings")
}
try FileManager.default.createDirectory(at: directory, withIntermediateDirectories: true)
let generator = AVAssetImageGenerator(asset: asset)
generator.appliesPreferredTrackTransform = true
generator.maximumSize = CGSize(width: size, height: size)
generator.requestedTimeToleranceAfter = .zero
generator.requestedTimeToleranceBefore = .zero
var count = 0
for t in stride(from: 0, to: Int(ceil(duration * 100)), by: step) {
    try autoreleasepool {
        let time = CMTime(value: Int64(t), timescale: 100)
        guard let image = try? generator.copyCGImage(at: time, actualTime: nil) else {
            print("Skipped unavailable frame at \(t) cs")
            return
        }
        let bitmap = NSBitmapImageRep(cgImage: image)
        guard let data = bitmap.representation(using: .jpeg, properties: [.compressionFactor: 0.93])
            else { fatalError("JPEG encoding failed") }
        try data.write(to: directory.appendingPathComponent(String(format: "%05d.jpg", t)))
        count += 1
    }
}
guard count > 0 else { fatalError("No frames decoded") }
print("Wrote \(count) frames")

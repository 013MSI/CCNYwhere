/// Print the frame, recognized text, confidence and normalized center for each observation.
/// Use the top left as the origin so coordinates apply at any frame resolution.
import Foundation
import Vision

for file in CommandLine.arguments.dropFirst() {
    try autoreleasepool {
        let request = VNRecognizeTextRequest()
        request.usesLanguageCorrection = false
        request.minimumTextHeight = 0.006
        try VNImageRequestHandler(url: URL(fileURLWithPath: file)).perform([request])
        for observation in request.results ?? [] {
            guard let match = observation.topCandidates(1).first else { continue }
            let box = observation.boundingBox
            print(file, match.string, match.confidence, box.midX, 1 - box.midY, separator: "\t")
        }
    }
}

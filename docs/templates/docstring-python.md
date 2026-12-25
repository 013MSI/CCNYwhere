# Python docstring standard

Follow [PEP 257](https://peps.python.org/pep-0257/). Use `"""triple double quotes"""`. Public modules, classes, functions, and methods need docstrings.

## Module

The first statement in the file:

```python
"""Look up campus rooms and floors.

This module is the in-process API used by HTTP handlers.
It does not render the map UI.
"""
```

The first line is a one-sentence summary ending in a period. After a blank line, say what the module exports and what it does not do.

## Function or method

```python
def get_room(room_id: str) -> dict:
    """Return one room by id.

    Args:
        room_id: Campus room id, for example ``NAC-4-210``.

    Returns:
        A dict with ``id``, ``building``, ``floor``, and ``name``.

    Raises:
        KeyError: If no room has that id.
    """
```

Rules:

- First line: imperative summary (`Return one room by id.`).
- Document meaning, side effects, and errors. Types belong in annotations.
- Use Google-style sections: `Args`, `Returns`, `Raises`, `Yields` when they apply.
- One-line docstrings are allowed only when the behavior is obvious.

## Class

```python
class RoomIndex:
    """In-memory index of rooms keyed by room id."""
```

Document `__init__` on the method, not only on the class.

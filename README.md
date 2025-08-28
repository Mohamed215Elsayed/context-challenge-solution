📌 Project Description (with 2 contexts)

This React project is a list rendering app that uses two React Contexts (SizeContext and PlaceContext) to manage shared state and per-item data efficiently.

Contexts used:

SizeContext → provides a global imageSize value (100px or 150px), controlled by a checkbox in App.

PlaceContext → provides the details of a single place (id, name, description, imageId) to its child components, so they don’t need props drilling.

How it works:

App manages isLarge state and passes imageSize down via SizeContext.Provider.

List loops through places and wraps each Place in its own PlaceContext.Provider.

Place consumes PlaceContext to display a place’s name and description.

PlaceImage consumes both contexts:

SizeContext → decides the image size.

PlaceContext → gets the place info to render the correct image.

Key learnings:
✅ How multiple contexts can be combined in the same app.
✅ How to avoid prop drilling by using PlaceContext per list item.
✅ How to apply global state (image size) with SizeContext.
✅ Clean, modular component structure (App → List → Place → PlaceImage).

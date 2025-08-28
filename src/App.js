import { useState } from "react";
import getImageUrl from "./utils.jsx";

import { places } from "./data.js";
import { SizeContext, PlaceContext } from "./Context.js";
import { useContext } from "react";

export default function App() {
  const [isLarge, setIsLarge] = useState(false);
  const imageSize = isLarge ? 150 : 100;
  return (
    <>
      <SizeContext.Provider value={imageSize}>
        <label>
          <input
            type="checkbox"
            checked={isLarge}
            onChange={(e) => {
              setIsLarge(e.target.checked);
            }}
          />
          Use large images
        </label>
        <hr />
        <List />
      </SizeContext.Provider>
    </>
  );
}
// function List() {
//   const listItems = places.map((place) => (
//     <PlaceContext.Provider key={place.id} value={place}>
//       <li key={place.id}>
//         <Place place={place} />
//       </li>
//     </PlaceContext.Provider>
//   ));
//   return <ul>{listItems}</ul>;
// }
function List() {
  return (
    <ul>
      {places.map((place) => (
        <PlaceContext.Provider key={place.id} value={place}>
          <li>
            <Place />
          </li>
        </PlaceContext.Provider>
      ))}
    </ul>
  );
}

function Place() {
  const place = useContext(PlaceContext);
  return (
    <>
      <PlaceImage place={place} />
      <p>
        <b>{place.name}</b>
        {": " + place.description}
      </p>
    </>
  );
}
function PlaceImage() {
  const imageSize = useContext(SizeContext);
  const place = useContext(PlaceContext);

  return (
    <img
      src={getImageUrl(place)}
      alt={place.name}
      width={imageSize}
      height={imageSize}
    />
  );
}

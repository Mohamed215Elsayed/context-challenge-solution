import React from "react";

export default function getImageUrl(place) {
  return "https://i.imgur.com/" + place.imageId + "l.jpg";
}

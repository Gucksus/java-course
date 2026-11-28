/* Called on mouseover (and focus) of a thumbnail.
   previewPic is the <img> element that fired the event. */
function upDate(previewPic) {

  // --- debugging: uncomment while testing, then re-comment ---
  // console.log("upDate fired");
  // console.log("alt:", previewPic.alt);
  // console.log("src:", previewPic.src);

  document.getElementById('image').innerHTML = previewPic.alt;

  document.getElementById('image').style.backgroundImage =
    "url('" + previewPic.src + "')";
}

/* Called on mouseout (and blur): put the preview box back to its original state. */
function undo() {
  const image = document.getElementById('image');

  image.style.backgroundImage = "url('')";
  image.innerHTML = "Hover over an image below to display here.";
}
const images = [
  {
    title: "Where the mountains meet",
    location: "Dolomites, Italy",
    alt: "Mountain peaks rising above a green alpine valley",
    src: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e",
  },
  {
    title: "A quieter kind of blue",
    location: "Amalfi Coast, Italy",
    alt: "Sunlit coastline with clear blue water",
    src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
  },
  {
    title: "The long way home",
    location: "Iceland",
    alt: "Open road winding toward a distant mountain landscape",
    src: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8",
  },
  {
    title: "A little room to breathe",
    location: "Lake Braies, Italy",
    alt: "Still alpine lake reflecting the surrounding mountains",
    src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
  },
  {
    title: "Chasing the last light",
    location: "Swiss Alps",
    alt: "Golden evening light falling over a dramatic mountain range",
    src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b",
  },
  {
    title: "A forest of our own",
    location: "Olympic National Park, USA",
    alt: "Sunlight filtering through a deep green forest",
    src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e",
  },
  {
    title: "The edge of everything",
    location: "Faroe Islands",
    alt: "Waves breaking along a rugged ocean coastline",
    src: "https://images.unsplash.com/photo-1518837695005-2083093ee35b",
  },
  {
    title: "Somewhere above the clouds",
    location: "Dolomites, Italy",
    alt: "Snow-capped peaks beneath a clear evening sky",
    src: "https://images.unsplash.com/photo-1519681393784-d120267933ba",
  },
  {
    title: "A view worth the climb",
    location: "Patagonia, Chile",
    alt: "Wide mountain panorama beneath a bright open sky",
    src: "https://images.unsplash.com/photo-1469474968028-56623f02e42e",
  },
  {
    title: "The wild, unhurried",
    location: "Serengeti, Tanzania",
    alt: "Wild animals moving across an open grassland",
    src: "https://images.unsplash.com/photo-1472396961693-142e6e269027",
  },
  {
    title: "A softer kind of morning",
    location: "Maui, Hawaii",
    alt: "Quiet tropical shoreline with soft morning light",
    src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
  },
  {
    title: "Desert, in full color",
    location: "Sahara, Morocco",
    alt: "Warm desert landscape stretching toward the horizon",
    src: "https://images.unsplash.com/photo-1509316785289-025f5b846b35",
  },
  {
    title: "Small things, slow days",
    location: "Somewhere green",
    alt: "Fresh green leaves lit by gentle daylight",
    src: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e",
  },
  {
    title: "A place to begin again",
    location: "Joshua Tree, California",
    alt: "Desert mountains beneath a wide, open sky",
    src: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429",
  },
  {
    title: "Nothing but the horizon",
    location: "Pacific Coast",
    alt: "A vast natural landscape opening toward the horizon",
    src: "https://images.unsplash.com/photo-1500534623283-312aade485b7",
  },
];

const gallery = document.querySelector("#gallery-grid");
const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector(".lightbox-image");
const lightboxTitle = document.querySelector("#lightbox-title");
const lightboxLocation = document.querySelector("#lightbox-location");
const lightboxCounter = document.querySelector(".lightbox-counter");
const closeButton = document.querySelector(".lightbox-close");
const previousButton = document.querySelector(".lightbox-prev");
const nextButton = document.querySelector(".lightbox-next");
const imageCount = document.querySelector("#image-count");
let activeIndex = 0;
let previouslyFocusedElement = null;

function imageUrl(src, width) {
  return `${src}?auto=format&fit=crop&w=${width}&q=85`;
}

function renderGallery() {
  const fragment = document.createDocumentFragment();
  imageCount.textContent = `${images.length} moments`;

  images.forEach((image, index) => {
    const button = document.createElement("button");
    button.className = "gallery-card";
    button.type = "button";
    button.setAttribute("aria-label", `View ${image.title}, ${image.location}`);
    button.style.animationDelay = `${Math.min(index * 35, 350)}ms`;

    const imageWrap = document.createElement("span");
    imageWrap.className = "card-image-wrap";

    const img = document.createElement("img");
    img.className = "card-image";
    img.src = imageUrl(image.src, 720);
    img.alt = image.alt;
    img.loading = index < 4 ? "eager" : "lazy";
    img.decoding = "async";

    const overlay = document.createElement("span");
    overlay.className = "card-overlay";
    overlay.setAttribute("aria-hidden", "true");

    const openIcon = document.createElement("span");
    openIcon.className = "card-open";
    openIcon.textContent = "↗";
    overlay.append(openIcon);
    imageWrap.append(img, overlay);

    const caption = document.createElement("span");
    caption.className = "card-caption";

    const title = document.createElement("span");
    title.className = "card-title";
    title.textContent = image.title;

    const location = document.createElement("span");
    location.className = "card-location";
    location.textContent = image.location;
    caption.append(title, location);

    button.append(imageWrap, caption);
    button.addEventListener("click", () => openLightbox(index));
    fragment.append(button);
  });

  gallery.append(fragment);
}

function updateLightbox() {
  const image = images[activeIndex];
  lightboxImage.src = imageUrl(image.src, 1800);
  lightboxImage.alt = image.alt;
  lightboxTitle.textContent = image.title;
  lightboxLocation.textContent = image.location;
  lightboxCounter.textContent = `${String(activeIndex + 1).padStart(2, "0")} / ${String(images.length).padStart(2, "0")}`;
}

function openLightbox(index) {
  activeIndex = index;
  previouslyFocusedElement = document.activeElement;
  updateLightbox();
  lightbox.hidden = false;
  document.body.classList.add("lightbox-open");
  closeButton.focus();
}

function closeLightbox() {
  lightbox.hidden = true;
  document.body.classList.remove("lightbox-open");
  lightboxImage.src = "";
  previouslyFocusedElement?.focus();
}

function showPrevious() {
  activeIndex = (activeIndex - 1 + images.length) % images.length;
  updateLightbox();
}

function showNext() {
  activeIndex = (activeIndex + 1) % images.length;
  updateLightbox();
}

closeButton.addEventListener("click", closeLightbox);
previousButton.addEventListener("click", showPrevious);
nextButton.addEventListener("click", showNext);

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

document.addEventListener("keydown", (event) => {
  if (lightbox.hidden) {
    return;
  }

  if (event.key === "Tab") {
    const firstButton = closeButton;
    const lastButton = nextButton;

    if (event.shiftKey && document.activeElement === firstButton) {
      event.preventDefault();
      lastButton.focus();
    } else if (!event.shiftKey && document.activeElement === lastButton) {
      event.preventDefault();
      firstButton.focus();
    }
  } else if (event.key === "Escape") {
    closeLightbox();
  } else if (event.key === "ArrowLeft") {
    showPrevious();
  } else if (event.key === "ArrowRight") {
    showNext();
  }
});

renderGallery();

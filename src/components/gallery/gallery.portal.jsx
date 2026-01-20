import { GalleryViewMobile } from "./gallery.view.mobile";
import { GalleryViewDesktop } from "./gallery.view.desktop";
import GalleryGesture from "./gallery.gesture";

export const GalleryPortal = ({ mobile, onDismiss, item }) => {
  console.log("PORTAL item", item?.id, item?.src);

  return mobile ? (
    <GalleryGesture onDismiss={onDismiss}>
      <GalleryViewMobile item={item} />
    </GalleryGesture>
  ) : (
    <GalleryViewDesktop item={item} />
  );
};

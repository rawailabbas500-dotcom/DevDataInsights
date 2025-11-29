import { Navigation } from "../Navigation";

export default function NavigationExample() {
  return (
    <div className="relative h-[300px] bg-gradient-to-b from-neutral-800 to-neutral-600">
      <Navigation />
      <div className="flex items-center justify-center h-full text-white text-sm">
        Scroll down to see navigation style change
      </div>
    </div>
  );
}

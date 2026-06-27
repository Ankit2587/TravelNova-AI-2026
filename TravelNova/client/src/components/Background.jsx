import beach from "../assets/images/beach.jpg";

function Background() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      <img
        src={beach}
        alt="Beach"
        className="w-full h-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-purple-900/10 to-black/30"></div>

      {/* Blur Layer */}
      <div className="absolute inset-0 backdrop-blur-[1px]"></div>
    </div>
  );
}

export default Background;
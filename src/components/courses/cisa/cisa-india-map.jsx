import { IMAGE_PATH } from "@/api/base-url";

const CisaIndiaMap = () => {
  return (
    <div className="py-12 bg-white">
      <div className="px-4 sm:px-6 lg:px-8">
        {/* Center-aligned Unified Map Image */}
        <img
          src={`${IMAGE_PATH}/map.webp`}
          width={2000}
          height={851}
          alt="India by AIA map and locations" title="India by AIA map and locations"
          className="block w-full h-auto object-contain drop-shadow-md"
          onError={(e) => {
            e.target.src = "/no-image.svg"; // fallback
          }}
          loading="lazy"
          decoding="async"
        />
      </div>
    </div>
  );
};

export default CisaIndiaMap;

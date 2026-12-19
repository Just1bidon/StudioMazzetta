import Image from "next/image";

type EquipmentCardProps = {
  title: string;
  iconUrl: string;
  description: string;
  subDescription?: string;
  align: "left" | "right";
};

export default function EquipmentCard({
  title,
  iconUrl,
  description,
  subDescription,
  align,
}: EquipmentCardProps) {
  return (
    <section className="max-sm:w-full">
      <div
        className={`w-full flex justify-around ${
          align === "left" ? "flex-row" : "flex-row-reverse"
        }`}
      >
        {/* Card */}
        <div className="w-[220px] h-[145px] sm:h-[170px] bg-white shadow-lg rounded-lg py-4 px-6 flex flex-col justify-start">
          <div className="flex justify-between items-start">
            <h3 className="text-black text-lg font-bold">{title}</h3>
            <div className="">
              <Image src={iconUrl} alt="" width={30} height={30} />
            </div>
          </div>
          <p className="text-black mt-4 text-sm text-justify">{description}</p>
          {subDescription && (
            <p className="text-black text-xs mt-2">{subDescription}</p>
          )}
        </div>
      </div>
      {/* Separator */}
      <div className="block sm:hidden bg-[#243662] w-24 h-[2px] mx-auto mt-5"></div>
    </section>
  );
}

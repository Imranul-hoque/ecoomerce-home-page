import { footer } from "@/constants";
import Image from "next/image";
import Link from "next/link";


const Footer = () => {
  return (
    <div className="w-full bg-neutral-900 text-white">
      <div className="flex items-center justify-between h-18 px-4 md:px-6 lg:px-8">
        <Link href={"/"}>
          <Image src={"/logo.svg"} alt="Logo" width={40} height={40} />
        </Link>

        <div className="flex items-center gap-x-2">
            {
                footer.map((item, index) =>(
                    <p key={index} className="text-xs font-semibold text-gray-300 cursor-pointer">
                        {item}
                    </p>
                ))
            }
        </div>
      </div>
    </div>
  );
};

export default Footer;

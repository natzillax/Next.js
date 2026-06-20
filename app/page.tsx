import Image from "next/image";
import Card from "@/components/Card";
import Button from "@/components/Button";
import Link from "next/link";

export default function Home() {
  return (
    // 🌟 เอา bg-zinc-50 และ font-sans ออก เพื่อให้ใช้พื้นหลังสีชมพู และฟอนต์ Fredoka จาก Layout หลัก
    <div className="flex flex-col flex-1 items-center justify-center p-6 text-center">
      <h1 className="text-4xl font-extrabold text-slate-800 mb-4">Welcome</h1>

      <Image
        src="/image/20260504-DSCF0352.jpg"
        alt="Next.js Logo"
        width={250}
        height={180}
        priority
        className="rounded-xl mb-6 shadow-md"
      />

      <h2 className="text-2xl font-bold text-slate-700 mb-4">Movie List</h2>

      {/* 🌟 ทดลองส่งพรอพส์เข้าไปเพื่อให้การ์ดทำงานและโชว์ปุ่ม Watch / Delete ครับ */}
      <Card
        title="Kiki's Delivery Service"
        description="A young witch, on her mandatory year of independent life, finds fitting into a new community difficult."
        imgUrl="/image/20260504-DSCF0352.jpg"
      >
        <div>
          {/* <a href="/products">    ถ้าเป็น a มันจะหมุนตรงแท็บตอนโหลด
            <Button title="Watch Now 🎬" />
          </a> */}
          
          <Link href="/products">   
            <Button title="Watch Now 🎬" />
          </Link>

        </div>




      </Card>

    </div>
  );
}
import Link from "next/link";

export function Profile() {
  return (
    <Link href="/minha-handsplay">
      <button className="flex items-center gap-[7px] px-2 py-1 rounded">
        <div
          style={{ backgroundImage: `url(/profile.png)` }}
          className='w-[30px] h-[30px] bg-gray-300 bg-cover bg-center rounded-full'
        >
        </div>
        {/* <img width={14} src="/arrow-down.png" alt="" /> */}
      </button>
    </Link>
  );
}

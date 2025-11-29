import Link from "next/link";

export default function Menu() {
  return (
    <div className="flex gap-2 p-2 fixed top-1 z-50">
      <Link className="bg-blue-200 px-2 py-1 rounded-2xl text-black" href={"/"}>
        Home
      </Link>
      <Link
        className="bg-blue-200 px-2 py-1 rounded-2xl text-black"
        href={"/new"}
      >
        Rocket
      </Link>
      <Link
        className="bg-blue-200 px-2 py-1 rounded-2xl text-black"
        href={"/cloth"}
      >
        Cloth
      </Link>
    </div>
  );
}

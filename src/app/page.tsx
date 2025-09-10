import Image from "next/image";
import Elogios from "./components";
import { ElogioProvider } from "./components/context";

export default function Home() {
  return (
    <ElogioProvider>
      <Elogios />
    </ElogioProvider>
  );
}

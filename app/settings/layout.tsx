import { Separator } from "@/components/ui/separator";
import SettingSideBar from "./components/side-bar";

export default function SettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main>
      <Separator />
      <div className="relative container max-w-[1280px] mx-auto max-[1300px]:px-space-4 px-0 flex justify-start gap-gutter-condensed md:gap-gutter-spacious py-8">
        <SettingSideBar />
        <div className=" w-full">{children}</div>
      </div>
    </main>
  );
}

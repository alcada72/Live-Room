import { Input } from "@/components/ui/input";
import tr from "@/shared/traductor";
import { useLanguageStore } from "@/store/i18n.store";

export default function SignInPage() {
  const { switchLanguage } = useLanguageStore();
  return (
    <main className=" w-full  overflow-hidden">
      <div className="flex flex-col gap-4  justify-center ">
        <h1 className="text-lg text-primary font-black"> {tr("login")} </h1>
        <p className="text-lg"> {tr("loginDescription")} </p>
        <button
          className="bg-primary text-white px-4 py-2 rounded-lg"
          onClick={switchLanguage}
        >
          {tr("changelanguage")}
        </button>
      </div>
      <form method="post">
        <Input label={tr("email")} type="email" name="email" />
        <Input label={tr("password")} type="password" name="password" />
      </form>
    </main>
  );
}

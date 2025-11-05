import { cookies } from "next/headers";
import Auto from "@/components/Auto";

export default async function Page() {
  const store = await cookies();
  const cookie = "flash_message";
  const message = store.get(cookie)?.value || "";
  return (
    <section className="flex justify-between h-[50vh] pt-32 border-b border-white/20 mx-3 lg:mx-24">
      <header className="text-white">
        <h1 className="px-4 text-lg font-extralight">
          NICASTRO SA vous remercie de votre intérêt.
        </h1>
        <p className="px-4 text-4xl font-extralight mt-4">
          Vous avez presque terminé… Suivez notre page{" "}
          <a
            className="underline text-blue-500"
            target="blank"
            href="https://www.linkedin.com/company/nicastro/"
          >
            LinkedIn
          </a>{" "}
          <a target="blank" href="https://www.linkedin.com/company/nicastro/">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="28"
              height="28"
              fill="currentColor"
              className="bi bi-linkedin inline"
              viewBox="0 0 16 16"
            >
              <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z" />
            </svg>
          </a>
        </p>
        <h2 className="px-4 text-2xl pb-4 lg:text-2xl font-extralight mt-4">
          Votre envoi est en traitement. <br /> Nous vous contacterons
          rapidement pour discuter de votre projet.
        </h2>
        {message && <Auto message={message} />}
      </header>
    </section>
  );
}

/**  {message && (
          <div className="h-28 w-[336px] overflow-scroll whitespace-pre-wrap">
            <p className="text-white/90 font-medium">Votre projet :</p>
            <p className="ml-4 mt-8 text-white/75 font-medium text-sm">
              {message}
            </p>
          </div>
        )} */

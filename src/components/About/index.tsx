// Libs
import { useContext } from "react";
// Contexts
import { ContentContext } from "@src/contexts";
// Utils
import { getTopicData } from "@src/utils";
// Types
import type { About, Contact } from "@src/types-and-interfaces/interfaces";
// Compoenents
import ThemeSwitch from "@src/components/ThemeSwitch";

const AboutSection = () => {
  const { data } = useContext(ContentContext);

  const aboutDataArray = getTopicData(
    "decap-content/about/",
    data
  ) as unknown as About[];
  const aboutData = aboutDataArray[0] || {};

  const contactData = getTopicData(
    "decap-content/contact-info/",
    data
  ) as unknown as Contact[];

  return (
    <div
      id="about"
      className="bg-bg mt-[68px] py-[4rem] px-[2rem] flex flex-col h-fit xl:px-[4rem] xl:px-[8rem] lg:px-[6rem] md:px-[3rem] md:py-[2rem]"
    >
      <div className="flex flex-col-reverse items-center justify-between text-text md:flex-row">
        <div className="left flex flex-col items-center gap-4 h-fit text-center md:items-start md:text-left">
          <h1 className="text-5xl font-bold text-card-bg-1">
            {aboutData.title}
          </h1>
          <p className="text-2xl">{aboutData.role}</p>
          <p className="text-xl">{aboutData.about}</p>
          <p className="text-xl">{aboutData.skills.join(" | ")}</p>
          <div className="flex gap-5 mt-[1rem]">
            {contactData.map(({ contact_source, type, link, logo, file }) => {
              if (["file", "social", "email"].includes(type.toLowerCase())) {
                return (
                  <a
                    title={contact_source}
                    href={
                      type === "email"
                        ? "mailto:" + link
                        : type === "file"
                        ? file
                        : link
                    }
                    target="_blank"
                    rel="noreferrer noopener"
                    key={contact_source}
                    className="bg-card-bg-1 p-[0.5rem] rounded-full h-[3rem] w-[3rem] flex items-center justify-center hover:scale-105 transition-transform"
                  >
                    <img
                      className="max-h-[1.3rem]"
                      src={logo}
                      alt={contact_source}
                    />
                  </a>
                );
              }
              return null;
            })}
          </div>
        </div>
        <div className="right mb-[2rem] md:mb-0">
          <ThemeSwitch />
        </div>
      </div>
    </div>
  );
};

export default AboutSection;

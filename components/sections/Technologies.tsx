import { HomeTechnologiesData, TechnologiesData } from "@/types/template.type";
import { FaAws } from "react-icons/fa";
import {
  SiAngular, SiDocker, SiDotnet, SiExpress, SiFigma, SiFirebase, SiFlutter, SiFramer, SiGithubactions, SiGooglecloud,
  SiGraphql, SiJavascript, SiKotlin, SiKubernetes, SiLangchain, SiLaravel, SiMongodb, SiMysql, SiNestjs,
  SiNextdotjs, SiNodedotjs, SiPostgresql, SiPython, SiPytorch, SiReact, SiRedis, SiSketch, SiStorybook, SiSwift, SiTailwindcss,
  SiTensorflow, SiTerraform, SiTypescript, SiVuedotjs, SiWebflow,
} from "react-icons/si";
import { VscAzure } from "react-icons/vsc";
import { Eyebrow, SplitTitle, reveal } from "@/components/common/motion";

/** Technology icon names used in data/template.json → icon + brand colour. */
const techIcons = {
  react: [SiReact, "#61dafb"], nextjs: [SiNextdotjs, "#ffffff"], typescript: [SiTypescript, "#3178c6"],
  javascript: [SiJavascript, "#f7df1e"], tailwind: [SiTailwindcss, "#38bdf8"], vue: [SiVuedotjs, "#42b883"],
  angular: [SiAngular, "#dd0031"], node: [SiNodedotjs, "#5fa04e"], express: [SiExpress, "#ffffff"],
  nestjs: [SiNestjs, "#e0234e"], python: [SiPython, "#3776ab"], dotnet: [SiDotnet, "#7e5fdc"],
  laravel: [SiLaravel, "#ff2d20"], graphql: [SiGraphql, "#e10098"], flutter: [SiFlutter, "#45b8f0"],
  kotlin: [SiKotlin, "#a97bff"], swift: [SiSwift, "#f05138"], firebase: [SiFirebase, "#ffca28"],
  postgres: [SiPostgresql, "#4169e1"], mysql: [SiMysql, "#4479a1"], mongodb: [SiMongodb, "#47a248"],
  redis: [SiRedis, "#ff4438"], tensorflow: [SiTensorflow, "#ff6f00"], pytorch: [SiPytorch, "#ee4c2c"],
  langchain: [SiLangchain, "#1c9c8b"], aws: [FaAws, "#ff9900"], gcp: [SiGooglecloud, "#4285f4"],
  azure: [VscAzure, "#0089d6"], docker: [SiDocker, "#2496ed"], kubernetes: [SiKubernetes, "#326ce5"],
  terraform: [SiTerraform, "#844fba"], githubactions: [SiGithubactions, "#2088ff"], figma: [SiFigma, "#f24e1e"], framer: [SiFramer, "#ffffff"], sketch: [SiSketch, "#f7b500"],
  storybook: [SiStorybook, "#ff4785"], webflow: [SiWebflow, "#4353ff"],
} as const;

export function TechIcon({ name }: { name: string }) {
  const entry = techIcons[name as keyof typeof techIcons];
  if (!entry) return null;
  const [Icon, color] = entry;
  return <Icon aria-hidden style={{ color }} />;
}

/** Dark technology stack section: grouped, hoverable technology tiles. */
export default function Technologies() {
  const { eyebrow, title, text } = HomeTechnologiesData;
  return (
    <section className="qt-section qt-dark qt-tech">
      <div className="qt-container">
        <div className="qt-split-head is-end">
          <div>
            <Eyebrow light>{eyebrow}</Eyebrow>
            <SplitTitle text={title} />
          </div>
          {text && <p className="qt-muted-light qt-tech-text" {...reveal(200)}>{text}</p>}
        </div>
        <div className="qt-tech-groups">
          {TechnologiesData.items.map((group, index) => (
            <div key={group.title} className="qt-tech-group" {...reveal(100 * ((index % 3) + 1))}>
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item.name}><TechIcon name={item.icon} /><span>{item.name}</span></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

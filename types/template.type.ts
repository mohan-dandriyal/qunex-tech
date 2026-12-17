import data from "@/data/template.json";

const category = data.categories.QunexTech;
const templateData = category.sections;

export const SiteData = data.common.Metadata;
export const HeaderData = data.common.Header.variants.QunexTechHeader1;
export const FooterData = data.common.Footer.variants.QunexTechFooter1;
export const UiData = data.common.UI;
export const SeoData = data.common.Seo;
export const FormsData = data.common.Forms;

export const PageData = category.templateComponents["template-1"].pages;
export const PageBannerData = templateData.PageBanner.variants;
export const HeroData = templateData.HomeHero.variants.QunexTechHomeHero1;
export const HomeAboutData = templateData.HomeAbout.variants.QunexTechHomeAbout1;
export const HomeServicesData = templateData.HomeServices.variants.QunexTechHomeServices1;
export const HomeProcessData = templateData.HomeProcess.variants.QunexTechHomeProcess1;
export const HomeTeamData = templateData.HomeTeam.variants.QunexTechHomeTeam1;
export const HomeProjectsData = templateData.HomeProjects.variants.QunexTechHomeProjects1;
export const HomeTechnologiesData = templateData.HomeTechnologies.variants.QunexTechHomeTechnologies1;
export const HomeBlogData = templateData.HomeBlog.variants.QunexTechHomeBlog1;

export const ServicesData = templateData.ServiceListing.variants.QunexTechServiceListing1;
export const IndustriesData = templateData.IndustryListing.variants.QunexTechIndustryListing1;
export const ProjectsData = templateData.ProjectListing.variants.QunexTechProjectListing1;
export const ArticlesData = templateData.ArticleListing.variants.QunexTechArticleListing1;
export const CtaData = templateData.Cta.variants.QunexTechCta1;
export const ProcessData = templateData.Process.variants.QunexTechProcess1;
export const EngagementsData = templateData.Engagements.variants.QunexTechEngagements1;
export const FaqData = templateData.Faq.variants.QunexTechFaq1;
export const TechnologiesData = templateData.Technologies.variants.QunexTechTechnologies1;

export const AboutData = {
  intro: templateData.AboutIntro.variants.QunexTechAboutIntro1,
  mission: templateData.AboutMission.variants.QunexTechAboutMission1.items,
  expertise: templateData.AboutExpertise.variants.QunexTechAboutExpertise1,
};

export const WhyChooseUsData = {
  intro: templateData.WhyChooseUsIntro.variants.QunexTechWhyChooseUsIntro1,
  reasons: templateData.WhyChooseUsReasons.variants.QunexTechWhyChooseUsReasons1.items,
  comparison: templateData.WhyChooseUsComparison.variants.QunexTechWhyChooseUsComparison1,
  commitments: templateData.WhyChooseUsCommitments.variants.QunexTechWhyChooseUsCommitments1.items,
};

export const OurTeamData = {
  intro: templateData.TeamIntro.variants.QunexTechTeamIntro1,
  members: templateData.TeamMembers.variants.QunexTechTeamMembers1.items,
  disciplines: templateData.TeamDisciplines.variants.QunexTechTeamDisciplines1.items,
  values: templateData.TeamValues.variants.QunexTechTeamValues1.items,
  detail: templateData.TeamDetail.variants.QunexTechTeamDetail1,
  photoLabel: templateData.TeamPhotoLabel.variants.QunexTechTeamPhotoLabel1.items,
};

export const CareersData = {
  intro: templateData.CareersIntro.variants.QunexTechCareersIntro1,
  benefits: templateData.CareersBenefits.variants.QunexTechCareersBenefits1.items,
  hiring: templateData.CareersHiring.variants.QunexTechCareersHiring1.items,
  jobs: templateData.CareersJobs.variants.QunexTechCareersJobs1.items,
  offer: templateData.CareersOffer.variants.QunexTechCareersOffer1.items,
};

export const AwardsData = {
  intro: templateData.AwardsIntro.variants.QunexTechAwardsIntro1,
  awards: templateData.AwardsAwards.variants.QunexTechAwardsAwards1.items,
  standards: templateData.AwardsStandards.variants.QunexTechAwardsStandards1.items,
  milestones: templateData.AwardsMilestones.variants.QunexTechAwardsMilestones1.items,
};

export const TestimonialData = {
  intro: templateData.TestimonialsIntro.variants.QunexTechTestimonialsIntro1,
  items: templateData.TestimonialsItems.variants.QunexTechTestimonialsItems1.items,
  outcomes: templateData.TestimonialsOutcomes.variants.QunexTechTestimonialsOutcomes1.items,
};

export const FaqPageData = {
  intro: templateData.FaqIntro.variants.QunexTechFaqIntro1,
  groups: templateData.FaqGroups.variants.QunexTechFaqGroups1.items,
};

export const ContactData = {
  intro: templateData.ContactIntro.variants.QunexTechContactIntro1,
  options: templateData.ContactOptions.variants.QunexTechContactOptions1.items,
};

export const QuoteData = {
  intro: templateData.RequestQuoteIntro.variants.QunexTechRequestQuoteIntro1,
  next: templateData.RequestQuoteNext.variants.QunexTechRequestQuoteNext1.items,
};

export const ServicesAboutData = templateData.ServicesAbout.variants.QunexTechServicesAbout1;
export const ServicesHeadingData = templateData.ServicesList.variants.QunexTechServicesList1;
export const IndustriesIntroData = templateData.IndustriesIntro.variants.QunexTechIndustriesIntro1;
export const PolicyData = templateData.Policies.variants;

export type SiteDataType = typeof SiteData;
export type HeaderDataType = typeof HeaderData;
export type FooterDataType = typeof FooterData;
export type HeroDataType = typeof HeroData;
export type AboutDataType = typeof AboutData;
export type ServicesDataType = typeof ServicesData;
export type OurTeamDataType = typeof OurTeamData;
export type TestimonialDataType = typeof TestimonialData;
export type FaqDataType = typeof FaqData;
export type ContactDataType = typeof ContactData;
export type UiDataType = typeof UiData;

export type SiteLink = HeaderDataType["cta"];
export type TextItem = (typeof CareersData.hiring)[number];
export type QA = FaqDataType["items"][number];
export type Intro = typeof OurTeamData.intro & Partial<Pick<typeof AboutData.intro, "points">>;
export type Forms = typeof FormsData;
export type FormKind = Exclude<keyof Forms, "labels" | "privacyHref" | "emailSubject" | "emailSubjectWithRole">;
export type Project = (typeof ProjectsData.projects)[number];
export type Post = (typeof ArticlesData.posts)[number];
export type TeamMember = OurTeamDataType["members"][number];
export type SocialLink = TeamMember["socials"][number];
export type LegalDoc = (typeof PolicyData)[keyof typeof PolicyData];

export const serviceLinks = ServicesData.services.map(({ title: label, slug }) => ({ label, url: `/services/${slug}` }));
export const postCategories = Array.from(new Set(ArticlesData.posts.map((post) => post.category)));
export const projectCategories = Array.from(new Set(ProjectsData.projects.map((project) => project.category)));

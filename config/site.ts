export type SiteConfig = typeof siteConfig;

export const siteConfig = {
  name: "Frontend Simple Practice",
  description: " A practice project for frontend development. ",
  navItems: [
    {
      label: "Posts",
      href: "/",
    },
    {
      label: "Photos",
      href: "/photos",
    },
    {
      label: "Users",
      href: "/users",
    },
    {
      label: "Todos",
      href: "/todos",
    },

  ],
  navMenuItems: [
    {
      label: "Profile",
      href: "/profile",
    },
    {
      label: "Dashboard",
      href: "/dashboard",
    },
    {
      label: "Projects",
      href: "/projects",
    },
    {
      label: "Team",
      href: "/team",
    },
    {
      label: "Calendar",
      href: "/calendar",
    },
    {
      label: "Settings",
      href: "/settings",
    },
    {
      label: "Help & Feedback",
      href: "/help-feedback",
    },
    {
      label: "Logout",
      href: "/logout",
    },
  ],
  links: {
    github: "https://github.com/Aiden1024",
    twitter: "https://twitter.com/hero_ui",
    docs: "https://heroui.com",
    discord: "https://discord.gg/9b6yyZKmH4",
    sponsor: "https://patreon.com/jrgarciadev",
  },
};

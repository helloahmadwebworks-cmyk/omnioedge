// src/data/clientVideos.ts — Official Client Video Production & Content Creation Reels
export interface ClientVideoReel {
  id: string;
  client: string;
  title: string;
  url: string;
}

export const clientVideoChannel = {
  handle: '@Eliteluxuriousretreat',
  name: "Elite Men's Salon Dubai",
  url: 'https://www.youtube.com/@Eliteluxuriousretreat/shorts',
} as const;

export const contentCreationReels: readonly ClientVideoReel[] = [
  {
    id: 'm8cz9ep6UNo',
    client: "Elite Men's Salon Dubai",
    title: "Your October Reset: A Men's Grooming Ritual in Dubai",
    url: 'https://www.youtube.com/shorts/m8cz9ep6UNo',
  },
  {
    id: 'Yf7fjRY0Bmo',
    client: "Elite Men's Salon Dubai",
    title: "Switch Off for an Hour | Elite Men's Salon Dubai",
    url: 'https://www.youtube.com/shorts/Yf7fjRY0Bmo',
  },
  {
    id: 't7UvVn0W1WM',
    client: "Elite Men's Salon Dubai",
    title: "That Fresh-Cut Confidence | Elite Men's Salon Dubai",
    url: 'https://www.youtube.com/shorts/t7UvVn0W1WM',
  },
  {
    id: 'JDk3uwKC4Wo',
    client: "Elite Men's Salon Dubai",
    title: "More Than a Haircut: The Elite Men's Salon Experience in Dubai",
    url: 'https://www.youtube.com/shorts/JDk3uwKC4Wo',
  },
  {
    id: 'bn6nmDk_L74',
    client: "Elite Men's Salon Dubai",
    title: 'Dubai Work Stress? This Is Your Sign to Book',
    url: 'https://m.youtube.com/shorts/bn6nmDk_L74',
  },
];

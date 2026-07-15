const HOSTING_ID = "Hosting-1613864657831968386";

export const PHOTOS = [
  "689364ed-bbed-49dd-8019-6d38d6c64794",
  "9045f7d9-4253-42aa-b32f-154a5dfb1fa6",
  "a0ad9c78-2b7a-43c4-a6f1-93126c4b95aa",
  "f70c5703-ba14-43dc-82a5-3ca4094c0612",
  "e70b6dab-8dcc-474e-973f-fbdb837e9c8c",
] as const;

const HOST_AVATAR = "user/User/original/de465725-7b23-4c60-905f-b13ec15fa110";

export function photoUrl(index: number, width = 1200) {
  return `https://a0.muscache.com/im/pictures/hosting/${HOSTING_ID}/original/${PHOTOS[index]}.jpeg?im_w=${width}`;
}

export function avatarUrl(width = 240) {
  return `https://a0.muscache.com/im/pictures/${HOST_AVATAR}.jpeg?im_w=${width}`;
}

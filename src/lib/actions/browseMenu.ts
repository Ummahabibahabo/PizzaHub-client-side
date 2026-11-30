export const browseMenu = async () => {
  const res = await fetch(`${process.env.BASE_URL}/add-menus`);
  return await res.json();
};

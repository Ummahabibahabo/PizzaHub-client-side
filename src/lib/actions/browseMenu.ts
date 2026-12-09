export const browseMenu = async () => {
  const res = await fetch(`${process.env.BASE_URL}/add-menus`);
  return await res.json();
};
export const adminBrowseMenu = async () => {
  const res = await fetch(`${process.env.BASE_URL}/admin-menu-items`);
  return await res.json();
};

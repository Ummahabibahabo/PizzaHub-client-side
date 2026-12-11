export const browseMenu = async (category?: string) => {
  const url =
    category && category !== "All"
      ? `${process.env.BASE_URL}/add-menus?category=${encodeURIComponent(category)}`
      : `${process.env.BASE_URL}/add-menus`;

  const res = await fetch(url, { cache: "no-store" });
  return await res.json();
};

export const adminBrowseMenu = async () => {
  const res = await fetch(`${process.env.BASE_URL}/admin-menu-items`, {
    cache: "no-store",
  });
  return await res.json();
};

export const getFeaturedMenus = async () => {
  const res = await fetch(`${process.env.BASE_URL}/featured-menus`, {
    cache: "no-store",
  });

  if (!res.ok) {
    return [];
  }

  return await res.json();
};

export const getCategoryCounts = async () => {
  const res = await fetch(`${process.env.BASE_URL}/menu-categories`, {
    cache: "no-store",
  });

  if (!res.ok) {
    return [];
  }

  return await res.json();
};

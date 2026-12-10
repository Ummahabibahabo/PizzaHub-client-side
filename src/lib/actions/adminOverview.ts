export const adminTotalRegisterUsers = async () => {
  const res = await fetch(`${process.env.BASE_URL}/admin/user-stats`);
  return await res.json();
};

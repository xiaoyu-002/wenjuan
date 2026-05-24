// 优先读取线上环境变量，若没有则退回本地端口
const HOST = process.env.NEXT_PUBLIC_API_HOST || "http://localhost:3001"; // Mock 的 host

export async function get(url: string) {
  const res = await fetch(`${HOST}${url}`);
  const data = res.json();
  return data;
}
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function post(url: string, body: any) {
  const res = await fetch(`${HOST}${url}`, {
    method: "post",
    body: JSON.stringify(body),
  });
  const data = res.json();
  return data;
}

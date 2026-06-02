export async function publishToFacebookPage(message: string): Promise<any> {
  const pageId = process.env.FB_PAGE_ID;
  const accessToken = process.env.FB_PAGE_ACCESS_TOKEN;

  if (!pageId || !accessToken) {
    throw new Error('Missing FB_PAGE_ID or FB_PAGE_ACCESS_TOKEN');
  }

  const url = `https://graph.facebook.com/v19.0/${pageId}/feed`;
  
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      message: message,
      access_token: accessToken,
    }),
  });

  const data = await res.json();
  
  if (!res.ok) {
    throw new Error(data.error?.message || 'Failed to publish to Facebook');
  }

  return data;
}

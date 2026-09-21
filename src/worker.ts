interface Env {
  ASSETS: {
    fetch(input: Request | string, init?: RequestInit): Promise<Response>;
  };
}

const APEX_HOST = 'dwntwnsdl.com';

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const host = url.hostname.toLowerCase();

    let redirect = false;

    if (url.protocol === 'http:') {
      url.protocol = 'https:';
      redirect = true;
    }

    if (host === `www.${APEX_HOST}`) {
      url.hostname = APEX_HOST;
      redirect = true;
    }

    if (redirect) {
      return Response.redirect(url.toString(), 301);
    }

    const response = await env.ASSETS.fetch(request);

    if (host.endsWith('.workers.dev')) {
      const headers = new Headers(response.headers);
      headers.set('X-Robots-Tag', 'noindex, nofollow');
      return new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers,
      });
    }

    return response;
  },
};

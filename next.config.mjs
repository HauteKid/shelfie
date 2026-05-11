const remotePatterns = [
  { protocol: "https", hostname: "books.google.com", pathname: "/books/content/**" },
  { protocol: "http", hostname: "books.google.com", pathname: "/books/content/**" },
  { protocol: "https", hostname: "books.googleusercontent.com", pathname: "/**" },
  { protocol: "http", hostname: "books.googleusercontent.com", pathname: "/**" },
  { protocol: "https", hostname: "lh3.googleusercontent.com", pathname: "/**" },
  {
    protocol: "https",
    hostname: "covers.openlibrary.org",
    pathname: "/**",
  },
];

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
if (supabaseUrl) {
  try {
    const host = new URL(supabaseUrl).hostname;
    remotePatterns.push({
      protocol: "https",
      hostname: host,
      pathname: "/storage/v1/object/public/**",
    });
  } catch {
    /* ignore */
  }
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns,
  },
};

export default nextConfig;

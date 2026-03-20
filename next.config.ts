import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactCompiler: true,
  // Ensure large data/model directories are not processed
  serverExternalPackages: ['ollama'], 
}

export default nextConfig

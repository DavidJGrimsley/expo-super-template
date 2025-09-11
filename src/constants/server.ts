// Server configuration for Frame component
export const getServerConfig = () => {
  // Check if we have a custom server URL from environment variables
  const customServerUrl = process.env.EXPO_PUBLIC_SERVER_URL;
  
  if (customServerUrl) {
    return {
      serverUrl: customServerUrl,
      hasServerConfig: true
    };
  }

  // TODO: Update this with your actual Plesk domain when deploying
  // For development, this will show the fallback message on mobile
  // For production, set this to your actual domain like 'https://your-domain.com'
  const PRODUCTION_SERVER_URL = 'https://davidjgrimsley.com'; // Change to 'https://your-plesk-domain.com'
  
  return {
    serverUrl: PRODUCTION_SERVER_URL,
    hasServerConfig: PRODUCTION_SERVER_URL !== null
  };
};
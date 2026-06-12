export async function processMessage(
  message: string,
) {
  return {
    message: `Agent received: ${message}`,
  };
}
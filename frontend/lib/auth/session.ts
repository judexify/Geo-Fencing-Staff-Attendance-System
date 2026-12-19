import { JWTPayload, jwtVerify } from "jose";

// Helper: is this token genuine? Returns what's inside it if yes, or null if no

export async function verifyToken(
  token: string | undefined,
  secret: Uint8Array<ArrayBuffer>,
): Promise<JWTPayload | null> {
  if (!token) return null;

  // jwtVerify throws when a token is fake, edited or expired, so catch that here
  try {
    const { payload } = await jwtVerify(token, secret, {
      algorithms: ["HS256"],
    });

    return payload;
  } catch {
    return null;
  }
}

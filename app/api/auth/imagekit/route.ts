// this route.ts is the api endpoint 
import config from "@/lib/config"
import { getUploadAuthParams } from "@imagekit/next/server"

const {
  env: {
    imagekit: { publicKey, privateKey },
  },
} = config

export async function GET() {
    // to get the token , signature and expire 
    
  const authParams = getUploadAuthParams({
    privateKey,
    publicKey,
  })

  // return the res

  return Response.json(authParams)
}

import admin from "firebase-admin";

export default async () => {
  try {
    const serviceAccount = JSON.parse(
      process.env.FIREBASE_SERVICE_ACCOUNT
    );

    if (!admin.apps.length) {
      admin.initializeApp({
        credential: admin.credential.cert(serviceAccount)
      });
    }

    return {
      statusCode: 200,
      body: JSON.stringify({
        success: true,
        message: "LKSEARCH video checker is running"
      })
    };
  } catch (error) {
    console.error(error);
    return {
      statusCode: 500,
      body: "Firebase configuration error"
    };
  }
};

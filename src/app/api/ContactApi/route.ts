
import { prisma } from "@/lib/prisma";
import { enquirySchema } from "@/lib/validations/enquiry";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // Zod validation
    const result = enquirySchema.safeParse(body);

    if (!result.success) {
      return Response.json(
        {
          success: false,
          message: "Validation failed",
          errors: result.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = result.data;

    // 1. Save enquiry to Prisma database
    const enquiry_form = await prisma.enquiry_Form.create({
      data: {
        firstname: data.firstname,
        lastname: data.lastname || "",
        phone: data.phone,
        email: data.email || "",
        course: data.course || "",
        message: data.message || "",
        organization: data.organization || "",
        industry: data.industry || "",
        trainingRequirement: data.trainingRequirement || "",
        participants: data.participants
          ? Number(data.participants)
          : undefined,
        trainingMode: data.trainingMode || null,
        enquiryType: data.enquiryType,
      },
    });

    // 2. Send enquiry to Google Sheets
    let googleSheetStatus = "not_configured";

    try {
      const googleSheetUrl =
        process.env.GOOGLE_SHEET_WEBHOOK_URL;

      if (!googleSheetUrl) {
        console.error("Google Sheets webhook URL is missing");
      } else {
        const sheetResponse = await fetch(googleSheetUrl, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain;charset=utf-8",
          },
          body: JSON.stringify({
            firstName: data.firstname,
            lastName: data.lastname || "",
            email: data.email || "",
            phone: data.phone || "",
            course: data.course || "",
            messages: data.message || "",
            orgnization: data.organization || "",
            industry: data.industry || "",
            trainingRequirement: data.trainingRequirement || "",
            participants: data.participants || "",
            trainingMode: data.trainingMode || "",
            enquiryType: data.enquiryType || "",
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          }),
          cache: "no-store",
        });

        const sheetResult = await sheetResponse.text();

        console.log("Google Sheets HTTP status:", sheetResponse.status);
        console.log("Google Sheets response:", sheetResult);

        googleSheetStatus = sheetResponse.ok
          ? "sent"
          : "failed";
      }
    } catch (sheetError) {
      googleSheetStatus = "failed";
      console.error("Google Sheets submission error:", sheetError);
    }

    // 3. Return success
    return Response.json(
      {
        success: true,
        message: "Enquiry submitted successfully.",
        googleSheetStatus,
        data: enquiry_form,
      },
      { status: 201 }
    );

  } catch (error) {
    console.error("Enquiry API Error:", error);

    return Response.json(
      {
        success: false,
        message: "Failed to submit enquiry.",
      },
      { status: 500 }
    );
  }
}

"use server";

import { revalidatePath } from "next/cache";

export type IconReproFormState = {
  status: "idle" | "ok" | "error";
  message?: string;
};

const initialState: IconReproFormState = {
  status: "idle",
};

export async function submitIconRepro(
  _prev: IconReproFormState,
  _formData: FormData,
): Promise<IconReproFormState> {
  try {
    revalidatePath("/nested/icon-repro");
    return { status: "ok", message: "ok" };
  } catch (error) {
    return {
      status: "error",
      message: error instanceof Error ? error.message : "error",
    };
  }
}

export const initialIconReproState = initialState;

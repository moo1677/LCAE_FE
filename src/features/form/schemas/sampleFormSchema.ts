import { z } from "zod";

export const sampleFormSchema = z.object({
  name: z.string().min(1, "이름을 입력해주세요"),
  email: z.string().email("이메일 형식이 아닙니다"),
  age: z.number().int().positive("1 이상의 숫자를 입력해주세요"),
});

export type SampleFormData = z.infer<typeof sampleFormSchema>;

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Alert, Pressable, Text, TextInput, View } from "react-native";
import { sampleFormSchema, SampleFormData } from "../schemas/sampleFormSchema";

export function FormScreen() {
  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm<SampleFormData>({
    resolver: zodResolver(sampleFormSchema),
    defaultValues: { name: "", email: "", age: 0 },
  });

  const onSubmit = (data: SampleFormData) => {
    Alert.alert("제출됨", JSON.stringify(data));
  };

  return (
    <View className="flex-1 bg-white p-4">
      <Text className="mb-4 text-xl font-bold">RHF + Zod 샘플 폼</Text>
      <Text className="mb-1">이름</Text>
      <TextInput className="mb-2 rounded border p-2" placeholder="이름" {...register("name")} />
      {errors.name ? <Text className="text-red-500">{errors.name.message}</Text> : null}

      <Text className="mb-1">이메일</Text>
      <TextInput
        className="mb-2 rounded border p-2"
        placeholder="example@mail.com"
        keyboardType="email-address"
        {...register("email")}
      />
      {errors.email ? <Text className="text-red-500">{errors.email.message}</Text> : null}

      <Text className="mb-1">나이</Text>
      <TextInput
        className="mb-2 rounded border p-2"
        placeholder="나이"
        keyboardType="numeric"
        {...register("age", { valueAsNumber: true })}
      />
      {errors.age ? <Text className="text-red-500">{errors.age.message}</Text> : null}

      <Pressable onPress={handleSubmit(onSubmit)} className="rounded bg-blue-500 p-3">
        <Text className="text-white">제출</Text>
      </Pressable>
    </View>
  );
}

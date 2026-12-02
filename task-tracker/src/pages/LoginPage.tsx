import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";


export const loginSchema = z.object({
    email: z.string().min(1, "Почта обязательна к заполнению").trim().email("Введите корректный email"),
    password: z.string().min(1, "Пароль обязателен к заполнению").min(8, "Минимум 8 символов"),
});

export type LoginValues = z.infer<typeof loginSchema>;

export function LoginPage() {

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginValues>({
        resolver: zodResolver(loginSchema)
    });

    const onSubmit = (data: LoginValues) => {
        console.log(data)
    }

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-5 p-4 border-1 rounded-xl m-20">
            <label className="flex flex-col g-1">
                Почта
                <input type="email" {...register("email")} className="border-1 rounded-xl p-2" />
                {errors.email && <p className="text-red-700">{errors.email.message}</p>}
            </label>
            <label className="flex flex-col g-1">
                Пароль
                <input type="password" {...register("password")} className="border-1 rounded-xl p-2" />
                 {errors.password && <p className="text-red-700">{errors.password.message}</p>}
            </label>
            <button type="submit">Отправить!</button>
            {/* <button>Отправить!</button> */}
        </form>
    )
}
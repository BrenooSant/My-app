import { supabase } from "@/lib/supabase";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


export default function RegisterScreen() {
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [termsAccepted, setTermsAccepted] = useState(false);
    async function handleRegister() {
        if (!termsAccepted) {
            setError("Você precisa aceitar os termos.");
            return;
        }

        if (!fullName || !email || !password) {
            setError("Preencha todos os campos obrigatórios.");
            return;
        }

        if (password !== confirmPassword) {
            setError("As senhas não coincidem.");
            return;
        }

        setLoading(true);
        setError(null);

        // 1. Criar usuário
        const { data, error: signUpError } = await supabase.auth.signUp({
            email,
            password,
        });

        if (signUpError || !data.user) {
            setError(signUpError?.message ?? "Erro ao criar conta.");
            setLoading(false);
            return;
        }

        // 2. Criar perfil
        const { error: profileError } = await supabase.from("profiles").insert({
            id: data.user.id,
            full_name: fullName,
            phone,
            email
        });

        if (profileError) {
            setError("Conta criada, mas erro ao salvar perfil.");
            setLoading(false);
            return;
        }

        // 3. Sucessobren123456789
        setLoading(false);
        router.replace("./home");
    }
    return (
        <SafeAreaView className="flex-1 bg-white" edges={["top"]}>
            <View className="flex-1 px-6">

                {/* Header */}
                <View className="mt-4 flex-row items-center">
                    <TouchableOpacity
                        className="h-9 w-9 items-center justify-center rounded-full bg-[#0b2c63]"
                        onPress={() => router.back()}>
                        <Ionicons name="chevron-back" size={20} color="#fff" />
                    </TouchableOpacity>
                </View>

                <View className="mt-12 items-center">
                    <Text
                        className="text-[22px] text-[#111]"
                        style={{ fontFamily: "Poppins_600SemiBold" }}
                    >
                        Jogaê
                    </Text>
                </View>

                {/* Form */}
                <View className="mt-10 space-y-40 gap-4">

                    <Input
                        placeholder="Nome completo"
                        icon="person-outline"
                        value={fullName}
                        onChangeText={setFullName}
                    />

                    <Input
                        placeholder="Email"
                        icon="mail-outline"
                        keyboardType="email-address"
                        value={email}
                        onChangeText={setEmail}
                    />

                    <Input
                        placeholder="(+55)"
                        icon="call-outline"
                        keyboardType="phone-pad"
                        value={phone}
                        onChangeText={setPhone}
                    />

                    <Input
                        placeholder="Crie sua senha"
                        icon="lock-closed-outline"
                        secureTextEntry
                        value={password}
                        onChangeText={setPassword}
                    />

                    <Input
                        placeholder="Confirme sua senha"
                        icon="lock-closed-outline"
                        secureTextEntry
                        value={confirmPassword}
                        onChangeText={setConfirmPassword}
                    />
                </View>

                <View className="mt-4 flex-row items-start">
                    <TouchableOpacity
                        activeOpacity={0.8}
                        onPress={() => setTermsAccepted(!termsAccepted)}
                        className={`mt-1 h-4 w-4 items-center justify-center rounded border ${termsAccepted
                            ? "border-[#0b2c63] bg-[#0b2c63]"
                            : "border-[#bdbdbd]"
                            }`}
                    >
                        {termsAccepted && (
                            <Ionicons name="checkmark" size={12} color="#fff" />
                        )}
                    </TouchableOpacity>

                    <Text
                        className="ml-3 flex-1 text-[12px] text-[#6f6f6f]"
                        style={{ fontFamily: "Poppins_400Regular" }}
                    >
                        Ao marcar a caixa, você concorda com nossos{" "}
                        <Text className="text-[#0b2c63]">Termos</Text> e{" "}
                        <Text className="text-[#0b2c63]">Condições</Text>.
                    </Text>
                </View>
                {/* Footer */}
                <View className="mt-auto pb-8">
                    <TouchableOpacity
                        disabled={!termsAccepted || loading}
                        onPress={handleRegister}
                        className={`h-14 w-full items-center justify-center rounded-2xl ${termsAccepted ? "bg-[#002f63]" : "bg-[#cfcfcf]"
                            }`}
                    >
                        <Text
                            className="text-[16px] text-white"
                            style={{ fontFamily: "Poppins_600SemiBold" }}
                        >
                            {loading ? "Criando conta..." : "Criar conta"}
                        </Text>
                    </TouchableOpacity>

                    <View className="mt-4 flex-row justify-center gap-1">
                        <Text
                            className="text-[13px] text-[#6f6f6f]"
                            style={{ fontFamily: "Poppins_400Regular" }}
                        >
                            Já possui conta?
                        </Text>
                        <TouchableOpacity>
                            <Text
                                className="text-[13px] text-[#002f63]"
                                style={{ fontFamily: "Poppins_600SemiBold" }}
                                onPress={() => router.back()}>
                                Entrar
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>

            </View>
        </SafeAreaView>
    );
}

/* ---------- Input reutilizável ---------- */

function Input({
    placeholder,
    icon,
    value,
    onChangeText,
    secureTextEntry = false,
    keyboardType = "default",
}: {
    placeholder: string;
    icon: any;
    value?: string;
    onChangeText?: (text: string) => void;
    secureTextEntry?: boolean;
    keyboardType?: any;
}) {
    return (
        <View className="h-12 w-full flex-row items-center rounded-xl bg-[#f2f2f2] px-4">
            <TextInput
                value={value}
                onChangeText={onChangeText}
                placeholder={placeholder}
                placeholderTextColor="#a0a0a0"
                secureTextEntry={secureTextEntry}
                keyboardType={keyboardType}
                className="flex-1 text-[14px] text-[#222]"
                style={{ fontFamily: "Poppins_400Regular" }}
            />
            <Ionicons name={icon} size={18} color="#9b9b9b" />
        </View>
    );
}
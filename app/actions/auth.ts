"use server"

import { cookies } from "next/headers"
import { redirect } from "next/navigation"

export async function loginAction(formData: FormData) {
  const email = formData.get("email") as string
  const password = formData.get("password") as string

  // 簡単な認証チェック (test/test)
  if (email === "test@test.com" && password === "test") {
    // セッションクッキーを設定
    const cookieStore = await cookies()
    cookieStore.set("session", "authenticated", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7日間
    })

    // ホームページにリダイレクト
    redirect("/home")
  } else {
    // ログイン失敗時はエラーページにリダイレクト
    redirect("/?error=invalid")
  }
}

export async function logoutAction() {
  const cookieStore = await cookies()
  cookieStore.delete("session")
  redirect("/")
}

export async function checkAuth() {
  const cookieStore = await cookies()
  const session = cookieStore.get("session")
  return session?.value === "authenticated"
}

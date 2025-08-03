import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { loginAction } from "./actions/auth"
// エラーメッセージの表示を追加
import { Suspense } from "react"

// SearchParamsコンポーネントを追加
function LoginError({ searchParams }: { searchParams: { error?: string } }) {
  if (searchParams.error === "invalid") {
    return (
      <div className="mb-4 p-3 bg-red-900/50 border border-red-500/50 rounded-lg">
        <p className="text-red-300 text-sm text-center">メールアドレスまたはパスワードが正しくありません</p>
      </div>
    )
  }
  return null
}

// メインコンポーネントを更新してSearchParamsを受け取る
export default function LoginPage({ searchParams }: { searchParams: { error?: string } }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[url('/placeholder.svg?height=1080&width=1920')] opacity-10"></div>

      <Card className="w-full max-w-md bg-slate-800/80 backdrop-blur-lg border-purple-500/30 shadow-2xl shadow-purple-500/20">
        <CardHeader className="text-center pb-8">
          <div className="mx-auto mb-6">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              GachaMo
            </h1>
            <div className="h-1 w-20 mx-auto mt-2 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full"></div>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* テスト用認証情報 */}
          <div className="mb-6 p-4 bg-slate-700/30 rounded-lg border border-slate-600">
            <p className="text-sm text-slate-300 text-center mb-2">テスト用アカウント</p>
            <p className="text-xs text-slate-400 text-center">メール: test@test.com</p>
            <p className="text-xs text-slate-400 text-center">パスワード: test</p>
          </div>

          {/* エラーメッセージ */}
          <Suspense fallback={null}>
            <LoginError searchParams={searchParams} />
          </Suspense>

          {/* ログインフォーム */}
          <form action={loginAction} className="space-y-4">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-slate-200">
                  メールアドレス
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400 focus:border-purple-400 focus:ring-purple-400/20"
                  placeholder="your@email.com"
                  defaultValue="test@test.com"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-slate-200">
                  パスワード
                </Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  required
                  className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400 focus:border-purple-400 focus:ring-purple-400/20"
                  defaultValue="test"
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold py-3 shadow-lg shadow-purple-500/25 transition-all duration-300 hover:shadow-purple-500/40"
              >
                ログイン
              </Button>

              <div className="text-center">
                <Link href="#" className="text-sm text-purple-400 hover:text-purple-300 transition-colors">
                  パスワードをお忘れですか？
                </Link>
              </div>
            </div>

            <div className="space-y-4">
              <div className="relative">
                <Separator className="bg-slate-600" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="bg-slate-800 px-4 text-sm text-slate-400">または以下でログイン</span>
                </div>
              </div>

              <div className="space-y-3">
                <Button
                  variant="outline"
                  className="w-full bg-slate-700/50 border-slate-600 text-white hover:bg-slate-600/50 transition-all duration-300"
                >
                  <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                    <path
                      fill="currentColor"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="currentColor"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="currentColor"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    />
                    <path
                      fill="currentColor"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                  Googleでログイン
                </Button>

                <Button
                  variant="outline"
                  className="w-full bg-slate-700/50 border-slate-600 text-white hover:bg-slate-600/50 transition-all duration-300"
                >
                  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                  Xでログイン
                </Button>

                <Button
                  variant="outline"
                  className="w-full bg-slate-700/50 border-slate-600 text-white hover:bg-slate-600/50 transition-all duration-300"
                >
                  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.097.118.112.221.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.746-1.378l-.747 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.624 0 11.99-5.367 11.99-11.987C24.007 5.367 18.641.001 12.017.001z" />
                  </svg>
                  Appleでサインイン
                </Button>
              </div>
            </div>
          </form>

          <div className="text-center text-sm text-slate-400">
            アカウントをお持ちでないですか？{" "}
            <Link href="/signup" className="text-purple-400 hover:text-purple-300 transition-colors">
              新規登録はこちら
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Bell, Coins } from "lucide-react"
import { logoutAction } from "../actions/auth"

export default function HomePage() {
  const gachas = [
    {
      id: 1,
      title: "サイバーパンク幻影",
      image: "/placeholder.svg?height=300&width=400",
      remaining: "残り3日",
      price: "1000 P",
    },
    {
      id: 2,
      title: "古代の遺物",
      image: "/placeholder.svg?height=300&width=400",
      remaining: "残り7日",
      price: "1000 P",
    },
    {
      id: 3,
      title: "星空の守護者",
      image: "/placeholder.svg?height=300&width=400",
      remaining: "残り1日",
      price: "1500 P",
    },
    {
      id: 4,
      title: "魔法学園",
      image: "/placeholder.svg?height=300&width=400",
      remaining: "残り5日",
      price: "1000 P",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-lg border-b border-purple-500/30">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link
            href="/home"
            className="text-2xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
          >
            GachaMo
          </Link>

          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 bg-slate-800/50 rounded-full px-4 py-2">
              <Coins className="w-5 h-5 text-yellow-400" />
              <span className="text-white font-semibold">P 1,500</span>
            </div>

            <Button variant="ghost" size="icon" className="text-slate-300 hover:text-white">
              <Bell className="w-5 h-5" />
            </Button>

            <form action={logoutAction} className="inline">
              <button
                type="submit"
                className="flex items-center space-x-2 hover:bg-slate-700/50 rounded-lg p-2 transition-colors"
              >
                <Avatar className="w-8 h-8 border-2 border-purple-400">
                  <AvatarImage src="/placeholder.svg?height=32&width=32" />
                  <AvatarFallback>U</AvatarFallback>
                </Avatar>
                <span className="text-xs text-slate-300 hidden sm:block">ログアウト</span>
              </button>
            </form>
          </div>
        </div>
      </header>

      {/* Hero Banner */}
      <div className="relative h-80 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/80 to-pink-600/80"></div>
        <img src="/placeholder.svg?height=320&width=1200" alt="Featured Gacha" className="w-full h-full object-cover" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white">
            <h2 className="text-4xl font-bold mb-4">サイバーパンク幻影</h2>
            <p className="text-xl mb-6">限定SSRキャラクター登場！</p>
            <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold px-8 py-3 text-lg shadow-lg shadow-purple-500/25">
              今すぐ挑戦
            </Button>
          </div>
        </div>
      </div>

      {/* Gacha Grid */}
      <div className="container mx-auto px-4 py-8">
        <h3 className="text-2xl font-bold text-white mb-6">開催中のガチャ</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {gachas.map((gacha) => (
            <Link key={gacha.id} href={`/gacha/${gacha.id}`}>
              <Card className="bg-slate-800/50 border-slate-700 hover:border-purple-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/20 group cursor-pointer">
                <CardContent className="p-0">
                  <div className="relative overflow-hidden rounded-t-lg">
                    <img
                      src={gacha.image || "/placeholder.svg"}
                      alt={gacha.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 right-4">
                      <Badge variant="secondary" className="bg-red-600/80 text-white">
                        {gacha.remaining}
                      </Badge>
                    </div>
                  </div>

                  <div className="p-4">
                    <h4 className="text-xl font-semibold text-white mb-3">{gacha.title}</h4>
                    <div className="flex justify-between items-center">
                      <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold">
                        1回 {gacha.price}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      {/* Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-slate-900/90 backdrop-blur-lg border-t border-purple-500/30">
        <div className="container mx-auto px-4 py-3">
          <div className="flex justify-around">
            <Link href="/home" className="flex flex-col items-center text-purple-400">
              <div className="w-6 h-6 mb-1">🏠</div>
              <span className="text-xs">ホーム</span>
            </Link>
            <Link href="/collection" className="flex flex-col items-center text-slate-400 hover:text-purple-400">
              <div className="w-6 h-6 mb-1">📦</div>
              <span className="text-xs">コレクション</span>
            </Link>
            <Link href="/shop" className="flex flex-col items-center text-slate-400 hover:text-purple-400">
              <div className="w-6 h-6 mb-1">🛒</div>
              <span className="text-xs">ショップ</span>
            </Link>
            <Link href="/profile" className="flex flex-col items-center text-slate-400 hover:text-purple-400">
              <div className="w-6 h-6 mb-1">👤</div>
              <span className="text-xs">プロフィール</span>
            </Link>
          </div>
        </div>
      </nav>
    </div>
  )
}

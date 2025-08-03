import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Coins, Search } from "lucide-react"

// ログアウト機能を追加
import { logoutAction } from "../actions/auth"

export default function CollectionPage() {
  const collection = [
    {
      id: 1,
      name: "サイバー・ナイト",
      rarity: "SSR",
      series: "サイバーパンク幻影",
      image: "/placeholder.svg?height=120&width=120",
      obtained: "2024-01-15",
    },
    {
      id: 2,
      name: "ネオン・アサシン",
      rarity: "SSR",
      series: "サイバーパンク幻影",
      image: "/placeholder.svg?height=120&width=120",
      obtained: "2024-01-20",
    },
    {
      id: 3,
      name: "古代の剣",
      rarity: "SR",
      series: "古代の遺物",
      image: "/placeholder.svg?height=120&width=120",
      obtained: "2024-01-10",
    },
    {
      id: 4,
      name: "星の守護者",
      rarity: "SSR",
      series: "星空の守護者",
      image: "/placeholder.svg?height=120&width=120",
      obtained: "2024-01-25",
    },
    {
      id: 5,
      name: "デジタル・メイジ",
      rarity: "SR",
      series: "サイバーパンク幻影",
      image: "/placeholder.svg?height=120&width=120",
      obtained: "2024-01-18",
    },
    {
      id: 6,
      name: "魔法の杖",
      rarity: "R",
      series: "魔法学園",
      image: "/placeholder.svg?height=120&width=120",
      obtained: "2024-01-12",
    },
    {
      id: 7,
      name: "サイバー・ガンナー",
      rarity: "SR",
      series: "サイバーパンク幻影",
      image: "/placeholder.svg?height=120&width=120",
      obtained: "2024-01-22",
    },
    {
      id: 8,
      name: "古代の盾",
      rarity: "R",
      series: "古代の遺物",
      image: "/placeholder.svg?height=120&width=120",
      obtained: "2024-01-08",
    },
  ]

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "SSR":
        return "bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500"
      case "SR":
        return "bg-gradient-to-r from-yellow-400 to-orange-500"
      case "R":
        return "bg-gradient-to-r from-gray-400 to-gray-600"
      default:
        return "bg-gray-500"
    }
  }

  const getRarityBorder = (rarity: string) => {
    switch (rarity) {
      case "SSR":
        return "border-2 border-pink-500 shadow-lg shadow-pink-500/30"
      case "SR":
        return "border-2 border-yellow-500 shadow-md shadow-yellow-500/20"
      case "R":
        return "border border-gray-500"
      default:
        return "border border-gray-500"
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-lg border-b border-purple-500/30">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link href="/home">
              <Button variant="ghost" size="icon" className="text-slate-300 hover:text-white">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <h1 className="text-xl font-bold text-white">マイコレクション</h1>
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 bg-slate-800/50 rounded-full px-4 py-2">
              <Coins className="w-5 h-5 text-yellow-400" />
              <span className="text-white font-semibold">P 1,500</span>
            </div>

            {/* ヘッダーのユーザーアバターをクリック可能にしてログアウト機能を追加 */}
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

      <div className="container mx-auto px-4 py-8">
        {/* User Stats */}
        <div className="bg-slate-800/50 rounded-lg p-6 mb-8">
          <div className="flex items-center space-x-4 mb-4">
            <Avatar className="w-16 h-16 border-2 border-purple-400">
              <AvatarImage src="/placeholder.svg?height=64&width=64" />
              <AvatarFallback>U</AvatarFallback>
            </Avatar>
            <div>
              <h2 className="text-2xl font-bold text-white">プレイヤー名</h2>
              <div className="flex items-center space-x-2 text-slate-300">
                <Coins className="w-4 h-4 text-yellow-400" />
                <span>現在のポイント: 1,500 P</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-purple-400">{collection.length}</div>
              <div className="text-sm text-slate-400">総アイテム数</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-pink-400">
                {collection.filter((item) => item.rarity === "SSR").length}
              </div>
              <div className="text-sm text-slate-400">SSR所持数</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-cyan-400">85%</div>
              <div className="text-sm text-slate-400">コンプリート率</div>
            </div>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="mb-6">
          <Tabs defaultValue="all" className="w-full">
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <TabsList className="bg-slate-800/50 border-slate-700">
                <TabsTrigger value="all" className="data-[state=active]:bg-purple-600">
                  すべて
                </TabsTrigger>
                <TabsTrigger value="cyberpunk" className="data-[state=active]:bg-purple-600">
                  サイバーパンク幻影
                </TabsTrigger>
                <TabsTrigger value="ancient" className="data-[state=active]:bg-purple-600">
                  古代の遺物
                </TabsTrigger>
                <TabsTrigger value="star" className="data-[state=active]:bg-purple-600">
                  星空の守護者
                </TabsTrigger>
                <TabsTrigger value="magic" className="data-[state=active]:bg-purple-600">
                  魔法学園
                </TabsTrigger>
              </TabsList>

              <div className="flex gap-4 flex-1">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                  <Input
                    placeholder="アイテム名で検索…"
                    className="pl-10 bg-slate-800/50 border-slate-600 text-white placeholder:text-slate-400 focus:border-purple-400"
                  />
                </div>

                <Select defaultValue="obtained">
                  <SelectTrigger className="w-40 bg-slate-800/50 border-slate-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-800 border-slate-600">
                    <SelectItem value="obtained">入手順</SelectItem>
                    <SelectItem value="rarity">レアリティ順</SelectItem>
                    <SelectItem value="name">名前順</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <TabsContent value="all">
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {collection.map((item) => (
                  <Card
                    key={item.id}
                    className={`bg-slate-800/50 ${getRarityBorder(item.rarity)} hover:scale-105 transition-all duration-300 cursor-pointer`}
                  >
                    <CardContent className="p-3">
                      <div className="relative mb-3">
                        <img
                          src={item.image || "/placeholder.svg"}
                          alt={item.name}
                          className="w-full aspect-square object-cover rounded-lg"
                        />
                        <Badge
                          className={`absolute -top-2 -right-2 text-white font-bold text-xs ${getRarityColor(item.rarity)}`}
                        >
                          {item.rarity}
                        </Badge>
                      </div>
                      <h4 className="text-sm font-semibold text-white text-center mb-1 leading-tight">{item.name}</h4>
                      <p className="text-xs text-slate-400 text-center">{item.series}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="cyberpunk">
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {collection
                  .filter((item) => item.series === "サイバーパンク幻影")
                  .map((item) => (
                    <Card
                      key={item.id}
                      className={`bg-slate-800/50 ${getRarityBorder(item.rarity)} hover:scale-105 transition-all duration-300 cursor-pointer`}
                    >
                      <CardContent className="p-3">
                        <div className="relative mb-3">
                          <img
                            src={item.image || "/placeholder.svg"}
                            alt={item.name}
                            className="w-full aspect-square object-cover rounded-lg"
                          />
                          <Badge
                            className={`absolute -top-2 -right-2 text-white font-bold text-xs ${getRarityColor(item.rarity)}`}
                          >
                            {item.rarity}
                          </Badge>
                        </div>
                        <h4 className="text-sm font-semibold text-white text-center mb-1 leading-tight">{item.name}</h4>
                        <p className="text-xs text-slate-400 text-center">{item.series}</p>
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </TabsContent>

            {/* Other tab contents would be similar */}
          </Tabs>
        </div>
      </div>

      {/* Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-slate-900/90 backdrop-blur-lg border-t border-purple-500/30">
        <div className="container mx-auto px-4 py-3">
          <div className="flex justify-around">
            <Link href="/home" className="flex flex-col items-center text-slate-400 hover:text-purple-400">
              <div className="w-6 h-6 mb-1">🏠</div>
              <span className="text-xs">ホーム</span>
            </Link>
            <Link href="/collection" className="flex flex-col items-center text-purple-400">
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

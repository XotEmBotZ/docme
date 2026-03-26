"use client"

import Link from "next/link"
import {useState} from "react"
import {useRouter} from "next/navigation"
import {Sparkles, ArrowRight, Loader2, AlertCircle, Mail, Lock} from "lucide-react"
import {Button} from "@/components/ui/button"
import {Label} from "@/components/ui/label"
import {Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle} from "@/components/ui/card"
import {Checkbox} from "@/components/ui/checkbox"
import {authClient} from "@/lib/auth-client"
import {cn} from "@/lib/utils"
import {InputGroup, InputGroupAddon, InputGroupInput} from "@/components/ui/input-group"
import {loginSchema} from "@/lib/validations"

export default function LoginPage() {
	const router = useRouter()
	const [email, setEmail] = useState("")
	const [password, setPassword] = useState("")
	const [rememberMe, setRememberMe] = useState(false)
	const [loading, setLoading] = useState(false)
	const [errors, setErrors] = useState<string[]>([])

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault()
		setLoading(true)
		setErrors([])

		const result = loginSchema.safeParse({email, password})
		if (!result.success) {
			setErrors(result.error.issues.map((i) => i.message))
			setLoading(false)
			return
		}

		try {
			await authClient.signIn.email(
				{
					email,
					password,
					rememberMe,
				},
				{
					onRequest: () => {
						setLoading(true)
					},
					onSuccess: () => {
						router.push("/")
						router.refresh()
					},
					onError: (ctx) => {
						setErrors([ctx.error.message || "Invalid email or password"])
						setLoading(false)
					},
				},
			)
		} catch {
			setErrors(["An unexpected error occurred. Please try again."])
			setLoading(false)
		}
	}


	return (
		<div className="min-h-screen flex items-center justify-center bg-background p-4 relative overflow-hidden font-sans">
			{/* Background Decorative Elements - Refined for distinctive look */}
			<div className="absolute inset-0 -z-10 overflow-hidden">
				<div className="absolute top-[-15%] left-[-5%] size-[50%] bg-primary/10 rounded-full blur-[120px] animate-pulse duration-[10s]" />
				<div className="absolute bottom-[-15%] right-[-5%] size-[50%] bg-primary/10 rounded-full blur-[120px] animate-pulse duration-[10s] delay-1000" />
				<div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,transparent_0%,var(--background)_70%)] opacity-50" />
			</div>

			<div className="w-full max-w-[400px] flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-8 duration-1000 ease-out">
				<div className="flex flex-col items-center gap-4 text-center">
					<div className="relative group">
						<div className="absolute -inset-1 bg-gradient-to-r from-primary/50 to-primary rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200" />
						<div className="relative size-14 rounded-2xl bg-card border border-border/50 flex items-center justify-center shadow-2xl">
							<Sparkles className="size-7 text-primary animate-pulse" />
						</div>
					</div>
					<div className="flex flex-col gap-1">
						<h1 className="text-3xl font-bold tracking-tight font-heading bg-gradient-to-br from-foreground to-foreground/70 bg-clip-text text-transparent">
							Welcome back
						</h1>
						<p className="text-sm text-muted-foreground max-w-[280px]">Enter your credentials to access your docme account</p>
					</div>
				</div>

				<Card className="border-border/40 shadow-2xl bg-card/40 backdrop-blur-md overflow-hidden ring-1 ring-border/5">
					<form onSubmit={handleSubmit}>
						<CardHeader className="pb-4">
							<CardTitle className="text-xl font-semibold tracking-tight">Sign In</CardTitle>
							<CardDescription>Enter your email and password to continue</CardDescription>
						</CardHeader>
						<CardContent className="flex flex-col gap-6">
							{errors.length > 0 && (
								<div className="bg-destructive/10 border border-destructive/20 text-destructive text-sm p-4 rounded-xl flex flex-col gap-2 animate-in fade-in zoom-in-95 duration-300">
									<div className="flex items-center gap-3">
										<AlertCircle className="size-4 shrink-0" />
										<p className="font-bold">Please check your input:</p>
									</div>
									<ul className="list-disc list-inside ml-7 flex flex-col gap-1">
										{errors.map((error, i) => (
											<li key={i} className="font-medium">
												{error}
											</li>
										))}
									</ul>
								</div>
							)}
							<div className="flex flex-col gap-5">
								<div className="flex flex-col gap-2.5">
									<Label htmlFor="email" className="text-[11px] font-bold uppercase tracking-[0.1em] text-muted-foreground/90 ml-1">
										Email Address
									</Label>
									<InputGroup className="h-11 bg-background/40 focus-within:bg-background/60 transition-all border-border/50 shadow-sm">
										<InputGroupAddon>
											<Mail className="text-muted-foreground/60" />
										</InputGroupAddon>
										<InputGroupInput
											id="email"
											type="email"
											placeholder="name@example.com"
											value={email}
											onChange={e => setEmail(e.target.value)}
											required
											disabled={loading}
											className="placeholder:text-muted-foreground/40"
										/>
									</InputGroup>
								</div>
								<div className="flex flex-col gap-2.5">
									<div className="flex items-center justify-between ml-1">
										<Label htmlFor="password" className="text-[11px] font-bold uppercase tracking-[0.1em] text-muted-foreground/90">
											Password
										</Label>
										<Link
											href="/forgot-password"
											className="text-[11px] font-bold text-primary hover:text-primary/80 transition-colors uppercase tracking-wider">
											Forgot password?
										</Link>
									</div>
									<InputGroup className="h-11 bg-background/40 focus-within:bg-background/60 transition-all border-border/50 shadow-sm">
										<InputGroupAddon>
											<Lock className="text-muted-foreground/60" />
										</InputGroupAddon>
										<InputGroupInput
											id="password"
											type="password"
											placeholder="••••••••"
											value={password}
											onChange={e => setPassword(e.target.value)}
											required
											disabled={loading}
											className="placeholder:text-muted-foreground/40"
										/>
									</InputGroup>
								</div>
								<div className="flex items-center gap-2.5 ml-1 mt-1">
									<Checkbox
										id="remember"
										className="rounded-md border-border/60 data-[state=checked]:bg-primary data-[state=checked]:border-primary transition-all shadow-sm"
										checked={rememberMe}
										onCheckedChange={checked => setRememberMe(checked === true)}
										disabled={loading}
									/>
									<label
										htmlFor="remember"
										className="text-xs font-medium text-muted-foreground leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer hover:text-foreground transition-colors">
										Remember me for 30 days
									</label>
								</div>
							</div>
						</CardContent>
						<CardFooter className="pt-2 pb-8">
							<Button
								type="submit"
								className={cn(
									"w-full h-12 rounded-xl font-bold tracking-tight shadow-lg shadow-primary/20 transition-all active:scale-[0.98]",
									loading ? "opacity-90" : "hover:shadow-xl hover:shadow-primary/30",
								)}
								disabled={loading}>
								{loading ? (
									<>
										<Loader2 className="animate-spin" data-icon="inline-start" />
										Verifying...
									</>
								) : (
									<>
										Continue
										<ArrowRight data-icon="inline-end" className="group-hover:translate-x-1 transition-transform" />
									</>
								)}
							</Button>
						</CardFooter>
					</form>
				</Card>

				<p className="text-center text-sm text-muted-foreground animate-in fade-in slide-in-from-bottom-2 duration-1000 delay-500">
					Don&apos;t have an account?{" "}
					<Link href="/register" className="text-primary hover:text-primary/80 transition-colors font-bold tracking-tight">
						Create an account
					</Link>
				</p>
			</div>
		</div>
	)
}

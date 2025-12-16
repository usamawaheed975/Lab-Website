import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BookOpen, Lightbulb, Users, GraduationCap, ExternalLink } from "lucide-react"
import LogoBackground from "@/components/logo-background"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50/30">
      <LogoBackground />

      {/* Hero Section */}
      <section className="relative py-32">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-light text-gray-900 mb-8 leading-tight">
            Discrete Mathematics and
            <br />
            Computation Intelligence Laboratory
          </h1>
          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
            Advancing the frontiers of mathematical computation through innovative research in graph theory, machine
            learning, optimization, and financial mathematics.
          </p>
        </div>
      </section>

      {/* Principal Investigator Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-light text-center mb-16 text-gray-900">Principal Investigator</h2>
            <div className="grid lg:grid-cols-3 gap-12 items-start">
              <div className="lg:col-span-1 text-center">
                <div className="relative w-64 h-64 mx-auto mb-6">
                  <Image
                    src="/images/pi-photo.png"
                    alt="Dr. Naveed Ahmed Azam"
                    fill
                    className="rounded-lg object-cover shadow-lg"
                  />
                </div>
                <h3 className="text-xl font-medium text-gray-900 mb-2">Dr. Naveed Ahmed Azam</h3>
                <p className="text-gray-600 mb-4">Principal Investigator & Laboratory Director</p>
                <Button asChild variant="outline" size="sm" className="bg-white/50 hover:bg-white/80">
                  <a
                    href="https://scholar.google.com/citations?user=HAmYWkQAAAAJ&hl=en"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Google Scholar
                  </a>
                </Button>
              </div>
              <div className="lg:col-span-2">
                <h3 className="text-2xl font-light text-gray-900 mb-6">Research Focus</h3>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  This lab focuses on developing mathematical methods to solve both theoretical and applied real-world
                  problems, particularly to provide solutions to the challenges faced by Pakistan, as outlined below:
                </p>

                <div className="space-y-6">
                  <div>
                    <h4 className="text-lg font-medium text-gray-900 mb-3">
                      Indigenous solutions to the challenges of Pakistan
                    </h4>
                    <p className="text-sm text-gray-600 mb-2 italic">
                      (Transportation, EV-based delivery, Economic Instability)
                    </p>
                    <ul className="text-gray-700 space-y-1 text-sm">
                      <li>• Rescheduling of Rawalpindi-Islamabad metro bus to minimize the passenger time delay.</li>
                      <li>• Analysis of Pakistan air route network to find the critical edges.</li>
                      <li>• Electric vehicle delivery problem.</li>
                      <li>• Optimization of busses route in Rawalpindi and Islamabad based on mobility information.</li>
                      <li>• Portfolio management subject to economic instability.</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-lg font-medium text-gray-900 mb-3">Theoretical problems</h4>
                    <ul className="text-gray-700 space-y-1 text-sm">
                      <li>• Enumeration of pairwise compatibility graphs.</li>
                      <li>• Enumeration of graphs with a desired number of vertices and self-loops.</li>
                      <li>• Solving graph isomorphism problem by using cospectral graphs.</li>
                      <li>• Enumeration of NSDD graph.</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-lg font-medium text-gray-900 mb-3">Bioinformatics</h4>
                    <ul className="text-gray-700 space-y-1 text-sm">
                      <li>• Reconstruction of evolutionary tree.</li>
                      <li>• Prediction models for QSPR/QSAR.</li>
                      <li>• Computer-aided drug discovery framework.</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Research Areas */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-light text-center mb-16 text-gray-900">Research Areas</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center bg-white/60 backdrop-blur-sm border-gray-200/50 hover:bg-white/80 transition-all">
              <CardHeader>
                <div className="mx-auto w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center mb-4">
                  <BookOpen className="w-6 h-6 text-blue-600" />
                </div>
                <CardTitle className="text-lg font-medium">Graph Theory</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600">
                  Exploring network structures, connectivity patterns, and algorithmic solutions for complex graph
                  problems.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center bg-white/60 backdrop-blur-sm border-gray-200/50 hover:bg-white/80 transition-all">
              <CardHeader>
                <div className="mx-auto w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center mb-4">
                  <Lightbulb className="w-6 h-6 text-green-600" />
                </div>
                <CardTitle className="text-lg font-medium">Machine Learning</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600">
                  Developing intelligent algorithms and models for pattern recognition, prediction, and decision-making.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center bg-white/60 backdrop-blur-sm border-gray-200/50 hover:bg-white/80 transition-all">
              <CardHeader>
                <div className="mx-auto w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-purple-600" />
                </div>
                <CardTitle className="text-lg font-medium">Optimization</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600">
                  Finding optimal solutions to complex problems using mathematical programming and heuristic methods.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center bg-white/60 backdrop-blur-sm border-gray-200/50 hover:bg-white/80 transition-all">
              <CardHeader>
                <div className="mx-auto w-12 h-12 bg-orange-50 rounded-lg flex items-center justify-center mb-4">
                  <GraduationCap className="w-6 h-6 text-orange-600" />
                </div>
                <CardTitle className="text-lg font-medium">Financial Mathematics</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600">
                  Applying mathematical models to financial markets, risk assessment, and quantitative trading
                  strategies.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* About Section - CHANGE: Removed the 15+ Research Projects, 50+ Publications, and 13 Team Members statistics */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-light mb-8 text-gray-900">About Our Laboratory</h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              The Discrete Mathematics and Computation Intelligence Laboratory (DMCI Lab) is a cutting-edge research
              facility dedicated to exploring the intersection of mathematical theory and computational applications.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Our interdisciplinary team combines rigorous mathematical foundations with innovative computational
              approaches to solve complex problems in various domains, from financial modeling to network analysis.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

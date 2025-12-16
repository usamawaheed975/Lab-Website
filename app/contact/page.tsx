import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Mail, Phone, MapPin, Clock } from 'lucide-react'
import AnimatedGraphBackground from "@/components/animated-graph-background"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gray-50/30">
      <AnimatedGraphBackground />

      <div className="relative py-12">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-light mb-4 text-gray-900">Contact Us</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Get in touch with our team for research collaborations, academic inquiries, or general information.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h2 className="text-2xl font-light mb-6 text-gray-900">Get in Touch</h2>

              <div className="space-y-6 mb-8">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Address</h3>
                    <p className="text-gray-600">
                      Department of Mathematics
                      <br />
                      Quaid-i-Azam University
                      <br />
                      Islamabad, Pakistan
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Phone</h3>
                    <p className="text-gray-600">+81 70-4303-8672</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Email</h3>
                    <p className="text-gray-600">naveedazam@qau.edu.pk</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Office Hours</h3>
                    <p className="text-gray-600">
                      Monday - Friday: 9:00 AM - 5:00 PM
                      <br />
                      Saturday: 10:00 AM - 2:00 PM
                      <br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>

              {/* Key Contact */}
              <Card className="bg-white/60 backdrop-blur-sm border-gray-200/50">
                <CardHeader>
                  <CardTitle className="text-lg font-medium">Principal Investigator</CardTitle>
                  <CardDescription>Direct contact for research inquiries</CardDescription>
                </CardHeader>
                <CardContent>
                  <div>
                    <h4 className="font-semibold">Dr. Naveed Ahmed Azam</h4>
                    <p className="text-sm text-gray-600">Laboratory Director</p>
                    <p className="text-sm text-blue-600">naveedazam@qau.edu.pk</p>
                    <p className="text-sm text-gray-600">+81 70-4303-8672</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <div>
              <Card className="bg-white/60 backdrop-blur-sm border-gray-200/50">
                <CardHeader>
                  <CardTitle className="text-lg font-medium">Send us a Message</CardTitle>
                  <CardDescription>
                    Fill out the form below and we'll get back to you as soon as possible.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="firstName">First Name</Label>
                        <Input id="firstName" placeholder="Your first name" className="bg-white/50" />
                      </div>
                      <div>
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input id="lastName" placeholder="Your last name" className="bg-white/50" />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" placeholder="your.email@example.com" className="bg-white/50" />
                    </div>

                    <div>
                      <Label htmlFor="subject">Subject</Label>
                      <Input id="subject" placeholder="What is this regarding?" className="bg-white/50" />
                    </div>

                    <div>
                      <Label htmlFor="message">Message</Label>
                      <Textarea
                        id="message"
                        placeholder="Please provide details about your inquiry..."
                        rows={6}
                        className="bg-white/50"
                      />
                    </div>

                    <Button type="submit" className="w-full bg-gray-900 hover:bg-gray-800">
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>

              {/* Location Card */}
              <Card className="mt-6 bg-white/60 backdrop-blur-sm border-gray-200/50">
                <CardHeader>
                  <CardTitle className="text-lg font-medium">Location</CardTitle>
                  <CardDescription>Quaid-i-Azam University, Islamabad</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="bg-gray-200/50 h-48 rounded-lg flex items-center justify-center">
                    <p className="text-gray-500">Department of Mathematics, QAU</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

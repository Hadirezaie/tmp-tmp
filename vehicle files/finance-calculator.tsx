"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"

export function FinanceCalculator({ price }: { price: number }) {
  const [deposit, setDeposit] = useState(price * 0.1)
  const [term, setTerm] = useState(48)
  const interestRate = 6.9 // Annual percentage rate

  const loanAmount = price - deposit
  const monthlyRate = interestRate / 100 / 12
  const monthlyPayment =
    (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, term)) / (Math.pow(1 + monthlyRate, term) - 1)
  const totalPayable = monthlyPayment * term + deposit

  return (
    <Card>
      <CardHeader>
        <CardTitle>Finance Calculator</CardTitle>
        <CardDescription>Calculate your monthly payments</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="deposit">Deposit: £{deposit.toLocaleString(undefined, { maximumFractionDigits: 0 })}</Label>
          <Slider
            id="deposit"
            min={0}
            max={price * 0.5}
            step={500}
            value={[deposit]}
            onValueChange={(value) => setDeposit(value[0])}
          />
          <Input type="number" value={deposit} onChange={(e) => setDeposit(Number(e.target.value))} className="mt-2" />
        </div>

        <div className="space-y-2">
          <Label htmlFor="term">Term: {term} months</Label>
          <Slider id="term" min={12} max={72} step={12} value={[term]} onValueChange={(value) => setTerm(value[0])} />
        </div>

        <div className="space-y-2 pt-4 border-t">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Vehicle Price:</span>
            <span className="font-semibold">£{price.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Deposit:</span>
            <span className="font-semibold">£{deposit.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Loan Amount:</span>
            <span className="font-semibold">£{loanAmount.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Interest Rate:</span>
            <span className="font-semibold">{interestRate}% APR</span>
          </div>
          <div className="flex justify-between text-lg font-bold pt-2 border-t">
            <span>Monthly Payment:</span>
            <span className="text-primary">
              £{monthlyPayment.toLocaleString(undefined, { maximumFractionDigits: 0 })}/mo
            </span>
          </div>
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>Total Payable:</span>
            <span>£{totalPayable.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
          </div>
        </div>

        <p className="text-xs text-muted-foreground">
          This is an estimate only. Final terms subject to credit approval. Representative APR {interestRate}%.
        </p>
      </CardContent>
    </Card>
  )
}

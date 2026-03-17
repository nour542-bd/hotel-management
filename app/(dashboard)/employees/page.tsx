"use client"

import { useState } from "react"
import { Plus, Pencil, Trash2, MoreHorizontal, Briefcase } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { CrudDialog } from "@/components/crud-dialog"
import { employees as initialEmployees, hotels, type Employee } from "@/lib/data"

const roleLabels: Record<string, string> = {
  manager: "Manager",
  receptionist: "Receptionniste",
  housekeeping: "Menage",
  maintenance: "Maintenance",
  chef: "Chef",
  security: "Securite",
}

const roleColors: Record<string, string> = {
  manager: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  receptionist: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  housekeeping: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  maintenance: "bg-red-500/10 text-red-400 border-red-500/20",
  chef: "bg-orange-500/10 text-orange-400 border-orange-500/20",
  security: "bg-slate-500/10 text-slate-400 border-slate-500/20",
}

const statusLabels: Record<string, string> = {
  active: "Actif",
  on_leave: "En conge",
  inactive: "Inactif",
}

const statusColors: Record<string, string> = {
  active: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  on_leave: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  inactive: "bg-red-500/10 text-red-400 border-red-500/20",
}

export default function EmployeesPage() {
  const [employeesList, setEmployeesList] = useState<Employee[]>(initialEmployees)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editing, setEditing] = useState<Employee | null>(null)
  const [search, setSearch] = useState("")
  const [filterRole, setFilterRole] = useState("all")

  const [form, setForm] = useState({
    firstName: "", lastName: "", email: "", phone: "", role: "receptionist" as Employee["role"],
    hotelId: hotels[0]?.id || "", salary: "", startDate: "", status: "active" as Employee["status"],
  })

  const openNew = () => {
    setEditing(null)
    setForm({ firstName: "", lastName: "", email: "", phone: "", role: "receptionist", hotelId: hotels[0]?.id || "", salary: "", startDate: "", status: "active" })
    setDialogOpen(true)
  }

  const openEdit = (emp: Employee) => {
    setEditing(emp)
    setForm({ firstName: emp.firstName, lastName: emp.lastName, email: emp.email, phone: emp.phone, role: emp.role, hotelId: emp.hotelId, salary: String(emp.salary), startDate: emp.startDate, status: emp.status })
    setDialogOpen(true)
  }

  const save = () => {
    if (editing) {
      setEmployeesList(employeesList.map((e) => e.id === editing.id ? { ...e, ...form, salary: Number(form.salary) } : e))
    } else {
      const newEmp: Employee = { id: `e${Date.now()}`, ...form, salary: Number(form.salary) }
      setEmployeesList([...employeesList, newEmp])
    }
    setDialogOpen(false)
  }

  const deleteEmployee = (id: string) => {
    setEmployeesList(employeesList.filter((e) => e.id !== id))
  }

  const filtered = employeesList
    .filter((e) => filterRole === "all" || e.role === filterRole)
    .filter((e) => `${e.firstName} ${e.lastName} ${e.email}`.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground tracking-tight">Employes</h1>
          <p className="text-sm text-muted-foreground mt-1">Gerez le personnel de vos hotels</p>
        </div>
        <Button onClick={openNew} size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90">
          <Plus className="mr-2 h-4 w-4" />Nouvel Employe
        </Button>
      </div>

      <div className="flex items-center gap-4 flex-wrap">
        <Input
          placeholder="Rechercher par nom ou email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="max-w-sm bg-card border-border"
        />
        <Select value={filterRole} onValueChange={setFilterRole}>
          <SelectTrigger className="w-[180px] bg-card border-border">
            <SelectValue placeholder="Filtrer par role" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tous les roles</SelectItem>
            {Object.entries(roleLabels).map(([key, label]) => (
              <SelectItem key={key} value={key}>{label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Badge variant="outline" className="text-xs">{filtered.length} employe(s)</Badge>
      </div>

      <Card className="border-0 bg-card shadow-sm">
        <CardHeader>
          <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Liste des Employes</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="border-border/50 hover:bg-transparent">
                <TableHead className="text-muted-foreground">Employe</TableHead>
                <TableHead className="text-muted-foreground">Role</TableHead>
                <TableHead className="text-muted-foreground">Hotel</TableHead>
                <TableHead className="text-muted-foreground">Salaire</TableHead>
                <TableHead className="text-muted-foreground">Debut</TableHead>
                <TableHead className="text-muted-foreground">Statut</TableHead>
                <TableHead className="text-muted-foreground text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((emp) => {
                const hotel = hotels.find((h) => h.id === emp.hotelId)
                return (
                  <TableRow key={emp.id} className="border-border/50">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold">
                          {emp.firstName[0]}{emp.lastName[0]}
                        </div>
                        <div className="flex flex-col">
                          <span className="font-medium text-foreground">{emp.firstName} {emp.lastName}</span>
                          <span className="text-xs text-muted-foreground">{emp.email}</span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10px] font-medium ${roleColors[emp.role]}`}>
                        <Briefcase className="h-3 w-3" />
                        {roleLabels[emp.role]}
                      </span>
                    </TableCell>
                    <TableCell className="text-muted-foreground text-sm">{hotel?.name || "N/A"}</TableCell>
                    <TableCell className="font-semibold text-foreground">{emp.salary.toLocaleString("fr-FR")} DT</TableCell>
                    <TableCell className="text-muted-foreground text-sm">{emp.startDate}</TableCell>
                    <TableCell>
                      <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-medium ${statusColors[emp.status]}`}>
                        {statusLabels[emp.status]}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8"><MoreHorizontal className="h-4 w-4" /></Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => openEdit(emp)}><Pencil className="mr-2 h-4 w-4" />Modifier</DropdownMenuItem>
                          <DropdownMenuItem onClick={() => deleteEmployee(emp.id)} className="text-destructive"><Trash2 className="mr-2 h-4 w-4" />Supprimer</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <CrudDialog open={dialogOpen} onOpenChange={setDialogOpen} title={editing ? "Modifier l'Employe" : "Nouvel Employe"} description="Informations de l'employe">
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="emp-fn" className="text-foreground">Prenom</Label>
              <Input id="emp-fn" value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} className="bg-muted/50" />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="emp-ln" className="text-foreground">Nom</Label>
              <Input id="emp-ln" value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} className="bg-muted/50" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="emp-email" className="text-foreground">Email</Label>
              <Input id="emp-email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="bg-muted/50" />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="emp-phone" className="text-foreground">Telephone</Label>
              <Input id="emp-phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="bg-muted/50" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div className="flex flex-col gap-2">
              <Label className="text-foreground">Role</Label>
              <Select value={form.role} onValueChange={(v: Employee["role"]) => setForm({ ...form, role: v })}>
                <SelectTrigger className="bg-muted/50"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {Object.entries(roleLabels).map(([key, label]) => (
                    <SelectItem key={key} value={key}>{label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col gap-2">
              <Label className="text-foreground">Hotel</Label>
              <Select value={form.hotelId} onValueChange={(v) => setForm({ ...form, hotelId: v })}>
                <SelectTrigger className="bg-muted/50"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {hotels.map((h) => <SelectItem key={h.id} value={h.id}>{h.name}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col gap-2">
              <Label className="text-foreground">Statut</Label>
              <Select value={form.status} onValueChange={(v: Employee["status"]) => setForm({ ...form, status: v })}>
                <SelectTrigger className="bg-muted/50"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Actif</SelectItem>
                  <SelectItem value="on_leave">En conge</SelectItem>
                  <SelectItem value="inactive">Inactif</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="emp-salary" className="text-foreground">Salaire (DT)</Label>
              <Input id="emp-salary" type="number" value={form.salary} onChange={(e) => setForm({ ...form, salary: e.target.value })} className="bg-muted/50" />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="emp-start" className="text-foreground">Date de debut</Label>
              <Input id="emp-start" type="date" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} className="bg-muted/50" />
            </div>
          </div>
          <Button onClick={save} className="bg-accent text-accent-foreground hover:bg-accent/90 mt-2">
            {editing ? "Mettre a jour" : "Creer l'Employe"}
          </Button>
        </div>
      </CrudDialog>
    </div>
  )
}

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/ui/button"
import { Input } from "@/ui/input"

const TodoModal = ({ open, setOpen, todo, setTodo, onSave }) => {
  if (!todo) return null

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit Todo</DialogTitle>
        </DialogHeader>

        <Input
          value={todo.title}
          onChange={(e) =>
            setTodo({ ...todo, title: e.target.value })
          }
        />

        <Button className="mt-4" onClick={onSave}>
          Save Changes
        </Button>
      </DialogContent>
    </Dialog>
  )
}

export default TodoModal

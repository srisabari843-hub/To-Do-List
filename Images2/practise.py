class Student:
    school="ABC School"

    def __init__(self,Name,marks):
      self.name=Name
      self.marks=marks
    
    def show_details(self):
      print("Name:",self.name)
      print("Marks:",self.marks)
      print("school",self.school)


    @classmethod
    def change_school(cls,new_school):
       cls.school=new_school
    
    @staticmethod
    def is_pass(marks):
      return marks >=35
   

s1=Student("sabari",70)
s2=Student("Kumar",28)   

s1.show_details()
print()

s2.show_details()
print()

Student.change_school("XYZ School")
   
print("Ater school change:\n")
s1.show_details()
print()
print("IS s1 pass? :",Student.is_pass(s1.marks))
print("Is s2 pass?",Student.is_pass(s2.marks))


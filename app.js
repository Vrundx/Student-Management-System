var app = angular.module("studentApp", []);

app.controller("StudentController", function($scope){

    $scope.students = [];

    $scope.student = {};

    $scope.editIndex = -1;

    var id = 101;

    function getGrade(marks){

        if(marks>=90)
            return "A+";
        else if(marks>=80)
            return "A";
        else if(marks>=70)
            return "B";
        else if(marks>=60)
            return "C";
        else
            return "F";
    }

    $scope.addStudent = function(){

        if(!$scope.student.name ||
           !$scope.student.course ||
           $scope.student.marks==null){

            alert("Please fill all fields");
            return;
        }

        if($scope.editIndex==-1){

            $scope.students.push({

                id:id++,

                name:$scope.student.name,

                course:$scope.student.course,

                marks:$scope.student.marks,

                grade:getGrade($scope.student.marks)

            });

        }
        else{

            $scope.students[$scope.editIndex].name=$scope.student.name;

            $scope.students[$scope.editIndex].course=$scope.student.course;

            $scope.students[$scope.editIndex].marks=$scope.student.marks;

            $scope.students[$scope.editIndex].grade=getGrade($scope.student.marks);

            $scope.editIndex=-1;

        }

        $scope.student={};

    };

    $scope.editStudent=function(index){

        $scope.student=angular.copy($scope.students[index]);

        $scope.editIndex=index;

    };

    $scope.deleteStudent=function(index){

        if(confirm("Delete this student?")){

            $scope.students.splice(index,1);

        }

    };

});
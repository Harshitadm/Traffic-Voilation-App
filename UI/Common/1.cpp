#include<iostream>
using namespace std;
int main()
{
    string myname;
    cout<<"what is your name:";
    cin>>myname;
    cout<<"Hello Harshita"<<myname;


}








#include<iostream>
namespace S2
{
    int a;
}
namespace S1
{

int a;


}
using namespace S2;
using namespace std;
using namespace S1;
int main()
{
    S1::a=100;
    cout<<S1 :: a;
    S2::a=200;
    cout<<S2 :: a;
    
}


#include<iostream>
using namespace std;
class A
{
    int a;
    public:
    void set(int x)
    {
        a=x;
    }
    void get()
    {
        cout<<a;
    }
};
    int main()
    {
        A A1;
        A1.set(10);
        A1.get();
        return 0;
    }
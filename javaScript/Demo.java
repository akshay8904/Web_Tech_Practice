class Demo{
    public static void main(String[] args){
        int x=48;
        int y=12;
        int m=gcd(x,y);
        System.out.println(m)
    }
    static int gcd(int m, int n){
        while(n!=0){
            int temp=n;
            n=m%n;
            m=temp;
        }
        return m;
    }
}
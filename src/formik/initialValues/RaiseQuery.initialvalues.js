/*-------------------Initial values for Raise Query Form---------------*/

export const invalues = (user) => ({
    name: user?.first_name || '',
    email: user?.email || '',
    userId: user?.userID || '',
    problemType: '',
    priority: '',
    subject: '',
    description: '',
});